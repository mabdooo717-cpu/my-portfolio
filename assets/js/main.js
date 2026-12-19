/* Main behaviour: navigation, content rendering, modal, filters and quizzes. */
(function () {
  'use strict';

  const data = window.PORTFOLIO_DATA || {};
  const $ = (selector, scope) => (scope || document).querySelector(selector);
  const $$ = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function listText(items) {
    return Array.isArray(items) && items.length ? items.join(', ') : 'Not provided';
  }

  function placeholder(label, compact) {
    return createEl('div', 'placeholder-box' + (compact ? ' compact' : ''), label);
  }

  function emptyState(title, message, icon) {
    const box = createEl('div', 'empty-state');
    box.appendChild(createEl('div', 'empty-icon', icon || '+'));
    box.appendChild(createEl('h3', '', title));
    box.appendChild(createEl('p', '', message));
    return box;
  }

  /* Theme toggle */
  function initThemeToggle() {
    const button = document.querySelector('.theme-toggle');
    if (!button) return;
    const root = document.documentElement;

    function apply(theme) {
      const dark = theme === 'dark';
      if (dark) root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }

    apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

    button.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch (e) {}
      apply(next);
    });
  }

  /* Mobile navigation and active link state */
  function initNavigation() {
    const menuButton = $('.menu-toggle');
    const nav = $('#site-nav');
    if (!menuButton || !nav) return;

    function closeMenu() {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }

    menuButton.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    $$('a', nav).forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menuButton.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (nav.classList.contains('open') && !nav.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
      }
    });

    const links = $$('a[href^="#"]', nav);
    const sections = links
      .map(function (link) { return document.getElementById(link.getAttribute('href').slice(1)); })
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || !sections.length) return;
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(function (section) { observer.observe(section); });
  }

  /* Accessible shared modal for images and PDF previews */
  const modal = $('#media-modal');
  const modalTitle = $('#modal-title');
  const modalBody = $('#modal-body');
  const modalCaption = $('#modal-caption');
  const modalClose = $('.modal-close');
  let lastFocused = null;

  function focusableInModal() {
    return $$('button, a[href], iframe, [tabindex]:not([tabindex="-1"])', modal)
      .filter(function (node) { return !node.disabled && node.offsetParent !== null; });
  }

  function openModal(title, content, caption) {
    if (!modal) return;
    lastFocused = document.activeElement;
    modalTitle.textContent = title || 'Preview';
    modalBody.replaceChildren(content);
    if (caption) {
      modalCaption.textContent = caption;
      modalCaption.hidden = false;
    } else {
      modalCaption.textContent = '';
      modalCaption.hidden = true;
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const first = focusableInModal()[0];
    if (first) first.focus();
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalBody.replaceChildren();
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function initModal() {
    if (!modal) return;
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (event) {
      if (!modal.classList.contains('open')) return;
      if (event.key === 'Escape') {
        closeModal();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusables = focusableInModal();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  function imagePreview(item) {
    const img = document.createElement('img');
    img.src = item.src || item.image || item.preview;
    img.alt = item.alt || item.previewAlt || '';
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
  }

  function openImage(item, title) {
    openModal(item.title || title || 'Image preview', imagePreview(item), item.caption || item.alt || '');
  }

  function openPdf(item) {
    const frame = document.createElement('iframe');
    frame.className = 'pdf-frame';
    frame.src = item.pdfPreview || item.file;
    frame.title = 'PDF preview of ' + item.title;
    frame.setAttribute('loading', 'lazy');
    const fallback = createEl('p', 'modal-caption', 'If the PDF does not appear in the preview, use the download link below.');
    const download = createEl('a', 'btn btn-primary btn-small', 'Download PDF');
    download.href = item.file;
    download.download = '';
    const wrap = createEl('div');
    wrap.appendChild(frame);
    wrap.appendChild(fallback);
    wrap.appendChild(download);
    openModal(item.title + ' — PDF preview', wrap, '');
  }

  /* Featured teaching projects */
  function initProjects() {
    const root = $('#projects-list');
    if (!root) return;
    const projects = Array.isArray(data.projects) ? data.projects : [];

    if (!projects.length) {
      root.appendChild(emptyState(
        'No teaching projects published yet',
        'Add real project details to assets/js/data.js. Completed project cards will appear here only after you supply accurate information and evidence.',
        'P'
      ));
      return;
    }

    projects.forEach(function (project) {
      const card = createEl('article', 'project-card');
      if (Array.isArray(project.images) && project.images.length) {
        const media = createEl('div', 'project-image');
        const img = imagePreview(project.images[0]);
        media.appendChild(img);
        card.appendChild(media);
      } else {
        const media = createEl('div', 'project-image');
        media.appendChild(placeholder('No project image supplied yet', true));
        card.appendChild(media);
      }

      const meta = createEl('div', 'project-meta');
      [['Grade', project.grade], ['Subject', project.subject]].forEach(function (pair) {
        if (pair[1]) meta.appendChild(createEl('span', 'tag', pair[0] + ': ' + pair[1]));
      });
      card.appendChild(meta);
      card.appendChild(createEl('h3', '', project.title || 'Untitled project'));
      card.appendChild(createEl('p', '', project.description || 'No description supplied.'));

      const objectives = createEl('div', 'project-detail');
      objectives.appendChild(createEl('strong', '', 'Learning objectives'));
      const objList = createEl('ul');
      (project.objectives || []).forEach(function (item) { objList.appendChild(createEl('li', '', item)); });
      if (!(project.objectives || []).length) objList.appendChild(createEl('li', '', 'Not provided'));
      objectives.appendChild(objList);
      card.appendChild(objectives);

      const contribution = createEl('div', 'project-detail');
      contribution.appendChild(createEl('strong', '', 'My individual contribution'));
      contribution.appendChild(createEl('p', '', project.contribution || 'Not provided'));
      card.appendChild(contribution);

      const materials = createEl('div', 'project-detail');
      materials.appendChild(createEl('strong', '', 'Materials used'));
      materials.appendChild(createEl('p', '', listText(project.materials)));
      card.appendChild(materials);

      if (project.results) {
        const results = createEl('div', 'project-detail');
        results.appendChild(createEl('strong', '', 'Results and evidence'));
        results.appendChild(createEl('p', '', project.results));
        card.appendChild(results);
      }

      card.appendChild(createEl('span', 'placeholder-note', project.results ? 'Evidence supplied' : 'No results/evidence claimed'));

      const actions = createEl('div', 'card-actions');
      (project.images || []).forEach(function (image, index) {
        const button = createEl('button', 'btn btn-secondary btn-small', index === 0 ? 'View image' : 'Image ' + (index + 1));
        button.type = 'button';
        button.addEventListener('click', function () { openImage(image, project.title); });
        actions.appendChild(button);
      });
      if (project.resource && project.resource.href) {
        const link = createEl('a', 'btn btn-primary btn-small', project.resource.label || 'Download resource');
        link.href = project.resource.href;
        link.download = '';
        actions.appendChild(link);
      }
      if (actions.children.length) card.appendChild(actions);
      root.appendChild(card);
    });
  }

  /* Teaching gallery with filters and lightbox */
  function initGallery() {
    const filters = $('#gallery-filters');
    const grid = $('#gallery-grid');
    const count = $('#gallery-count');
    if (!filters || !grid) return;
    const items = Array.isArray(data.gallery) ? data.gallery : [];
    const categories = ['All', 'Presentations', 'Worksheets', 'Educational Designs', 'Classroom Activities', 'Teaching Projects'];
    let active = 'All';

    categories.forEach(function (category) {
      const button = createEl('button', 'filter-btn' + (category === active ? ' active' : ''), category);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(category === active));
      button.addEventListener('click', function () {
        active = category;
        $$('button', filters).forEach(function (btn) {
          const on = btn === button;
          btn.classList.toggle('active', on);
          btn.setAttribute('aria-pressed', String(on));
        });
        render();
      });
      filters.appendChild(button);
    });

    function render() {
      grid.replaceChildren();
      let visible = items.filter(function (item) { return active === 'All' || item.category === active; });
      if (active === 'All') {
        const seen = new Set();
        visible = visible.filter(function (item) {
          const key = (item.src || '') + '|' + (item.caption || '') + '|' + (item.category || '');
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      }
      if (count) count.textContent = visible.length + ' image' + (visible.length === 1 ? '' : 's');

      if (!visible.length) {
        grid.appendChild(emptyState(
          'No images in this category yet',
          items.length
            ? 'Try another category, or add an image to this category in assets/js/data.js.'
            : 'Add real gallery images to assets/js/data.js. Placeholder states are shown until you supply your own images.',
          'G'
        ));
        return;
      }

      visible.forEach(function (item) {
        const figure = createEl('figure', 'gallery-item');
        figure.style.margin = '0';
        const button = createEl('button', 'gallery-media');
        button.type = 'button';
        button.setAttribute('aria-label', 'Open image preview: ' + (item.caption || item.alt || item.category));
        if (item.src) {
          const img = imagePreview(item);
          button.appendChild(img);
        } else {
          button.appendChild(placeholder('Image not supplied yet', false));
        }
        button.addEventListener('click', function () {
          if (item.src) openImage(item, item.category);
        });
        figure.appendChild(button);
        const figcaption = createEl('figcaption', 'gallery-caption');
        figcaption.appendChild(createEl('strong', '', item.caption || 'Untitled gallery image'));
        figcaption.appendChild(createEl('span', '', item.category || 'Uncategorised'));
        figure.appendChild(figcaption);
        grid.appendChild(figure);
      });
    }

    render();
  }

  /* Resource library with search, filters and previews */
  function initResources() {
    const grid = $('#resources-grid');
    const search = $('#resource-search');
    const categorySelect = $('#resource-category');
    const gradeSelect = $('#resource-grade');
    const count = $('#resource-count');
    if (!grid) return;
    const resources = Array.isArray(data.resources) ? data.resources : [];
    const categories = ['All', 'PDF Worksheets', 'Lesson Plans', 'PowerPoint Presentations', 'Grammar Exercises', 'Reading Comprehension', 'Vocabulary', 'Revision Sheets'];
    const grades = ['All', 'All Grades', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

    categories.forEach(function (value) {
      const option = createEl('option', '', value);
      option.value = value;
      categorySelect.appendChild(option);
    });
    grades.forEach(function (value) {
      const option = createEl('option', '', value === 'All' ? 'All grades' : value);
      option.value = value;
      gradeSelect.appendChild(option);
    });

    function render() {
      const term = search.value.trim().toLowerCase();
      const category = categorySelect.value;
      const grade = gradeSelect.value;
      const visible = resources.filter(function (item) {
        const text = [item.title, item.description, item.topic, item.category, item.grade, item.fileType]
          .filter(Boolean).join(' ').toLowerCase();
        return (!term || text.includes(term)) &&
          (category === 'All' || item.category === category) &&
          (grade === 'All' || item.grade === grade);
      });

      grid.replaceChildren();
      if (count) count.textContent = visible.length + ' resource' + (visible.length === 1 ? '' : 's');

      if (!visible.length) {
        grid.appendChild(emptyState(
          resources.length ? 'No resources match these filters' : 'No teaching materials published yet',
          resources.length
            ? 'Try a different search term, category or grade.'
            : 'Add real local files and their details to assets/js/data.js. No downloadable files are invented.',
          'R'
        ));
        return;
      }

      visible.forEach(function (item) {
        const card = createEl('article', 'resource-card');
        const canPreview = Boolean(item.pdfPreview || (item.file && /\.pdf$/i.test(item.file)) || item.preview);
        const previewAction = function () {
          if (item.pdfPreview || (item.file && /\.pdf$/i.test(item.file))) {
            if (!item.file) return;
            openPdf(item);
            return;
          }
          if (item.preview) openImage(item, item.title);
        };
        if (item.preview) {
          const thumb = createEl('button', 'resource-thumb');
          thumb.type = 'button';
          const isDocPreview = item.fileType === 'PPTX' || item.fileType === 'PPT' || item.category === 'PowerPoint Presentations';
          thumb.className = 'resource-thumb resource-thumb-button' + (isDocPreview ? ' resource-thumb-contain' : '');
          thumb.setAttribute('aria-label', 'Preview ' + (item.title || 'resource image'));
          const img = imagePreview(item);
          thumb.appendChild(img);
          thumb.addEventListener('click', previewAction);
          card.appendChild(thumb);
        } else {
          const thumb = createEl('div', 'resource-thumb');
          thumb.appendChild(placeholder('Preview image not supplied yet', true));
          card.appendChild(thumb);
        }

        const head = createEl('div', 'resource-head');
        head.appendChild(createEl('h3', '', item.title || 'Untitled resource'));
        if (item.fileType) head.appendChild(createEl('span', 'file-badge', item.fileType.toUpperCase()));
        card.appendChild(head);
        card.appendChild(createEl('p', '', item.description || 'No description supplied.'));

        const meta = createEl('div', 'resource-meta');
        [item.grade, item.topic, item.category].filter(Boolean).forEach(function (value) {
          meta.appendChild(createEl('span', 'meta-chip', value));
        });
        card.appendChild(meta);

        const actions = createEl('div', 'card-actions');
        const preview = createEl('button', 'btn btn-secondary btn-small', 'Preview');
        preview.type = 'button';
        preview.disabled = !canPreview;
        preview.addEventListener('click', previewAction);
        actions.appendChild(preview);

        const download = createEl('a', 'btn btn-primary btn-small', 'Download');
        const imageFile = item.preview && /\.(jpe?g|png|webp|gif|svg)$/i.test(item.preview) ? item.preview : null;
        const downloadSource = item.file || imageFile;
        if (downloadSource) {
          download.href = downloadSource;
          download.download = item.file ? '' : downloadSource.split('/').pop();
        } else {
          download.setAttribute('aria-disabled', 'true');
          download.classList.add('disabled');
          download.addEventListener('click', function (event) { event.preventDefault(); });
        }
        actions.appendChild(download);
        card.appendChild(actions);
        card.appendChild(createEl('span', 'placeholder-note', item.file ? 'Local file available' : imageFile ? 'Local image available' : 'Add local file to enable download'));
        grid.appendChild(card);
      });
    }

    [search, categorySelect, gradeSelect].forEach(function (control) {
      control.addEventListener('input', render);
      control.addEventListener('change', render);
    });
    render();
  }

  /* Certificates */
  function initCertificates() {
    const grid = $('#certificates-grid');
    if (!grid) return;
    const certificates = Array.isArray(data.certificates) ? data.certificates : [];

    if (!certificates.length) {
      grid.appendChild(emptyState(
        'No verified certificates added yet',
        'To display a certificate, add its image, exact title, issuing institution and issue date to assets/js/data.js. Only verified certificates will be shown.',
        'C'
      ));
      return;
    }

    certificates.forEach(function (item) {
      const card = createEl('article', 'certificate-card');
      const media = createEl('div', 'certificate-image');
      if (item.image) {
        const button = createEl('button', 'gallery-media');
        button.type = 'button';
        button.setAttribute('aria-label', 'Preview certificate: ' + item.title);
        button.style.aspectRatio = '4 / 3';
        button.appendChild(imagePreview(item));
        button.addEventListener('click', function () { openImage(item, item.title); });
        media.appendChild(button);
      } else {
        media.appendChild(placeholder('Certificate image not supplied yet', true));
      }
      card.appendChild(media);
      card.appendChild(createEl('h3', '', item.title || 'Untitled certificate'));
      card.appendChild(createEl('p', '', (item.institution || 'Institution not provided') + ' · ' + (item.date || 'Date not provided')));
      grid.appendChild(card);
    });
  }

  /* Interactive Learning Zone — sample questions, not personal materials */
  function initQuizzes() {
    const tabs = $('#quiz-tabs');
    const questionEl = $('#quiz-question');
    const optionsEl = $('#quiz-options');
    const feedbackEl = $('#quiz-feedback');
    const nextBtn = $('#quiz-next');
    const restartBtn = $('#quiz-restart');
    const progressEl = $('#quiz-progress');
    const scoreEl = $('#quiz-score');
    if (!tabs || !questionEl || !optionsEl) return;

    const quizzes = data.quizzes || {};
    const configs = [
      { key: 'grammar', label: 'Grammar quiz' },
      { key: 'vocabulary', label: 'Vocabulary exercise' },
      { key: 'fillBlanks', label: 'Fill in the blanks' },
      { key: 'correction', label: 'Sentence correction' }
    ];
    let key = configs[0].key;
    let index = 0;
    let score = 0;
    let answered = false;

    configs.forEach(function (config, i) {
      const button = createEl('button', 'quiz-tab' + (i === 0 ? ' active' : ''), config.label);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(i === 0));
      button.addEventListener('click', function () {
        key = config.key;
        index = 0;
        score = 0;
        $$('.quiz-tab', tabs).forEach(function (tab) {
          const active = tab === button;
          tab.classList.toggle('active', active);
          tab.setAttribute('aria-pressed', String(active));
        });
        render();
      });
      tabs.appendChild(button);
    });

    function selectedOption() {
      const checked = $('input[name="quiz-option"]:checked', optionsEl);
      return checked ? Number(checked.value) : null;
    }

    function render() {
      const questions = Array.isArray(quizzes[key]) ? quizzes[key] : [];
      answered = false;
      feedbackEl.hidden = true;
      feedbackEl.className = 'quiz-feedback';
      feedbackEl.textContent = '';
      optionsEl.replaceChildren();

      if (!questions.length) {
        questionEl.textContent = 'No questions supplied for this activity yet.';
        progressEl.textContent = '0 / 0';
        nextBtn.disabled = true;
        scoreEl.textContent = 'Score: 0 / 0';
        return;
      }

      const item = questions[index];
      progressEl.textContent = 'Question ' + (index + 1) + ' / ' + questions.length;
      questionEl.textContent = item.question;
      (item.options || []).forEach(function (option, i) {
        const label = createEl('label', 'quiz-option');
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'quiz-option';
        radio.value = String(i);
        radio.addEventListener('change', function () {
          $$('.quiz-option', optionsEl).forEach(function (node) { node.classList.remove('selected'); });
          label.classList.add('selected');
          nextBtn.textContent = 'Check answer';
          nextBtn.disabled = false;
        });
        label.appendChild(radio);
        label.appendChild(createEl('span', '', option));
        optionsEl.appendChild(label);
      });
      nextBtn.textContent = 'Check answer';
      nextBtn.disabled = true;
      scoreEl.textContent = 'Score: ' + score + ' / ' + questions.length;
    }

    nextBtn.addEventListener('click', function () {
      const questions = Array.isArray(quizzes[key]) ? quizzes[key] : [];
      if (!questions.length) return;
      const item = questions[index];
      const selected = selectedOption();

      if (!answered) {
        if (selected === null) return;
        answered = true;
        const correct = selected === item.answer;
        if (correct) score += 1;
        feedbackEl.className = 'quiz-feedback ' + (correct ? 'correct' : 'incorrect');
        feedbackEl.textContent = (correct ? 'Correct. ' : 'Not quite. ') + (item.explanation || '');
        feedbackEl.hidden = false;
        nextBtn.textContent = index + 1 < questions.length ? 'Next question' : 'Finish activity';
        $$('input[name="quiz-option"]', optionsEl).forEach(function (input) { input.disabled = true; });
        scoreEl.textContent = 'Score: ' + score + ' / ' + questions.length;
        return;
      }

      index += 1;
      if (index >= questions.length) {
        questionEl.textContent = 'Activity complete — your score is ' + score + ' out of ' + questions.length + '.';
        optionsEl.replaceChildren();
        progressEl.textContent = 'Finished';
        feedbackEl.hidden = true;
        nextBtn.disabled = true;
        nextBtn.textContent = 'Activity complete';
        scoreEl.textContent = 'Final score: ' + score + ' / ' + questions.length;
        return;
      }
      render();
    });

    restartBtn.addEventListener('click', function () {
      index = 0;
      score = 0;
      render();
    });

    render();
  }

  /* Boot */
  function boot() {
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();
    initThemeToggle();
    initNavigation();
    initModal();
    initProjects();
    initGallery();
    initResources();
    initCertificates();
    initQuizzes();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
