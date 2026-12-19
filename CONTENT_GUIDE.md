# Content & Asset Guide

This portfolio is a static website. All editable content is centralised in:

`assets/js/data.js`

You can add projects, gallery images, certificates and resources there without changing `index.html`.

The main HTML contains verified personal information from the original CV/portfolio, the five teaching-approach cards you supplied and the Teaching Skills card from your CV. The sample quiz questions are in `data.js` under `PORTFOLIO_DATA.quizzes`; they are generic practice questions and are not your personal teaching materials.

---

## Golden rules

1. Only add real projects, real files, real images and verified certificates.
2. Do not add fake results, testimonials, statistics, degrees or achievements.
3. Use paths relative to `index.html`.
4. Keep filenames simple: lowercase letters, numbers and hyphens work best.
5. Empty data arrays show honest empty states — this is intentional.
6. Do not rename or remove `data.js` or `main.js`; `index.html` loads them in that order.
7. `images/hero.jpeg` is used in the Hero section. `images/1.jpeg`, `images/3.jpeg` and `images/2.jpeg` appear in the gallery in that order with captions supplied by you. Their filenames and locations were intentionally kept unchanged. Alt text remains neutral and based only on what is visibly identifiable; edit it in `assets/js/data.js` if you want different wording.

---

## Folder structure

```text
portfolio/
  index.html
  CONTENT_GUIDE.md
  assets/
    css/styles.css
    js/data.js
    js/main.js
    images/profile/
    images/gallery/
    images/projects/
    images/certificates/
    images/resources/
    documents/worksheets/
    documents/lesson-plans/
    documents/presentations/
```

---

## Add a teaching project

Open `assets/js/data.js` and add an object to `PORTFOLIO_DATA.projects`.

```js
{
  title: "Past Simple Revision Project",
  description: "A short description using only accurate information.",
  grade: "Grade 8",
  subject: "English grammar",
  objectives: ["Use regular past forms", "Ask past-simple questions"],
  contribution: "Describe only your own role.",
  materials: ["Worksheet", "Presentation"],
  results: "Only verified evidence; omit this line if none exists.",
  images: [
    {
      src: "assets/images/projects/past-simple.jpg",
      alt: "Describe what the image shows for screen readers.",
      caption: "Project display"
    }
  ],
  resource: {
    label: "Download project brief",
    href: "assets/documents/lesson-plans/past-simple.pdf"
  }
}
```

Then:

1. Put `past-simple.jpg` in `assets/images/projects/`.
2. Put the PDF in `assets/documents/lesson-plans/`.
3. Save `data.js` and reload the page.

`results` is optional. If you omit it, the card says no results/evidence have been claimed.

---

## Add a gallery image

Add an object to `PORTFOLIO_DATA.gallery`:

```js
{
  category: "Worksheets",
  src: "assets/images/gallery/worksheet-1.jpg",
  alt: "Worksheet page showing three grammar exercises.",
  caption: "Grammar worksheet"
}
```

Valid categories:

- `Presentations`
- `Worksheets`
- `Educational Designs`
- `Classroom Activities`
- `Teaching Projects`

Put the image in `assets/images/gallery/`. Use descriptive `alt` text; do not write “image” or “photo” only.

---

## Add a downloadable resource (PDF or PowerPoint)

Add an object to `PORTFOLIO_DATA.resources`:

```js
{
  title: "Past Simple Worksheet",
  description: "A worksheet with guided grammar practice.",
  category: "PDF Worksheets",
  grade: "Grade 8",
  topic: "Past simple",
  fileType: "PDF",
  preview: "assets/images/resources/past-simple-preview.jpg",
  previewAlt: "Preview of the past simple worksheet",
  file: "assets/documents/worksheets/past-simple.pdf",
  pdfPreview: "assets/documents/worksheets/past-simple.pdf"
}
```

For PowerPoint:

```js
{
  title: "Introduction to Conditional Sentences",
  description: "A short presentation with examples.",
  category: "PowerPoint Presentations",
  grade: "Grade 9",
  topic: "Conditionals",
  fileType: "PPTX",
  preview: "assets/images/resources/conditionals-preview.jpg",
  previewAlt: "First slide of the conditionals presentation",
  file: "assets/documents/presentations/conditionals.pptx"
}
```

Files:

- PDF worksheets → `assets/documents/worksheets/`
- Lesson plans → `assets/documents/lesson-plans/`
- Presentations → `assets/documents/presentations/`
- Preview images → `assets/images/resources/`

Preview behaviour:

- If `pdfPreview` or a `.pdf` `file` exists, **Preview** opens the PDF in the modal viewer.
- If only `preview` exists, **Preview** opens the image.
- **Download** is active when `file` points to a real local file, or when `preview` points to a real local image; image-only resources download the displayed image.

Valid resource categories:

- `PDF Worksheets`
- `Lesson Plans`
- `PowerPoint Presentations`
- `Grammar Exercises`
- `Reading Comprehension`
- `Vocabulary`
- `Revision Sheets`

Valid grades:

- `All Grades`, `Grade 6`, `Grade 7`, `Grade 8`, `Grade 9`, `Grade 10`, `Grade 11`, `Grade 12`

You can add other grade strings if needed, but also add them as `<option>` values in `index.html` resource filter if you want a dedicated filter choice.

---

## Add a verified certificate

Add an object to `PORTFOLIO_DATA.certificates`:

```js
{
  title: "Exact certificate title",
  institution: "Exact issuing institution",
  date: "Month Year",
  image: "assets/images/certificates/certificate-1.jpg",
  alt: "Description of the certificate for screen readers"
}
```

Put the image in `assets/images/certificates/`. Do not add a certificate unless you can verify all four fields.

---

## Edit the sample quiz questions

The quiz questions are in `PORTFOLIO_DATA.quizzes`. Each quiz currently contains 15 generic sample questions ordered from easier A1 items to more demanding B2 items:

- `grammar` — present simple, present continuous, past simple, past continuous and future simple
- `vocabulary`
- `fillBlanks`
- `correction`

Each question has:

```js
{
  level: "A1",
  question: "She ___ to school every day.",
  options: ["go", "goes", "going", "gone"],
  answer: 1,
  explanation: "Short explanation."
}
```

`level` is ordering metadata only; the quiz does not display it. Keep the quiz arrays in A1 → A2 → B1 → B2 order.

`answer` is the zero-based index: `0` is the first option, `1` the second, etc.

These are clearly labelled sample questions. They are not your personal teaching resources.

---

## Edit teaching philosophy

Edit the five teaching-approach paragraphs directly in `index.html` inside the `#philosophy` section. The final card is titled `Teaching Skills`; its wording comes from your CV, so change it only if your CV changes.

---

## Images and performance

- Use JPEG for photos and PNG for graphics with text.
- Compress images before adding them; aim for roughly 150–250 KB per image where possible.
- Use sensible dimensions, for example 1200–1600 px wide for gallery images.
- Every image in data must have meaningful `alt` text.
- `loading="lazy"` is already applied by the renderer.

---

## Hosting

Upload the whole portfolio folder to any free static host (for example Netlify, Vercel, GitHub Pages, Cloudflare Pages or similar). The entry file is `index.html`. All paths are relative, so no build step or backend is required.
