/*
 * CENTRAL CONTENT DATA
 * ====================
 * Add projects, gallery images, certificates and resources here only.
 * The main HTML does not need to change when new content is added.
 *
 * Honesty rules:
 * - Only add real projects, verified certificates and files you actually have.
 * - Leave an array empty if you have nothing to show; the page will display an honest empty state.
 * - Use paths relative to index.html, for example:
 *   image: "assets/images/projects/unit-plan.jpg"
 *   file:  "assets/documents/worksheets/worksheet-1.pdf"
 *
 * Image objects use:
 * { src, alt, caption }
 */

window.PORTFOLIO_DATA = {
  // Central editable content. Keep empty arrays empty until real content exists.
  // Featured teaching projects. Empty = honest "no published projects" state.
  projects: [
    // Example structure (add only real projects):
    // {
    //   title: "Project title",
    //   description: "Short description of the project.",
    //   grade: "Grade 8",
    //   subject: "English grammar",
    //   objectives: ["Objective one", "Objective two"],
    //   contribution: "What you personally did.",
    //   materials: ["Material one", "Material two"],
    //   results: "Verified results/evidence only, or omit this field.",
    //   images: [{ src: "assets/images/projects/example.jpg", alt: "Description", caption: "Caption" }],
    //   resource: { label: "Download project brief", href: "assets/documents/lesson-plans/example.pdf" }
    // }
  ],

  // Teaching gallery. Add each image to the correct category.
  // Valid categories: Presentations, Worksheets, Educational Designs,
  // Classroom Activities, Teaching Projects.
  gallery: [
    {
      category: "Classroom Activities",
      src: "images/1.jpeg",
      alt: "A man wearing glasses and a white polo shirt stands in a classroom beside a projection screen displaying the heading '2- CONSISTENCY' and bullet points.",
      caption: "[Temporary caption — edit to describe image 1.jpeg]"
    },
    {
      category: "Classroom Activities",
      src: "images/2.jpeg",
      alt: "A man wearing glasses and a striped shirt stands in a classroom in front of a projection screen headed 'INTRODUCTION'; two seated people are visible in the foreground.",
      caption: "[Temporary caption — edit to describe image 2.jpeg]"
    },
    {
      category: "Classroom Activities",
      src: "images/3.jpeg",
      alt: "A man wearing glasses and a white polo shirt stands in a classroom with blue desks, Arabic wall posters, a German flag and a quote poster about education.",
      caption: "[Temporary caption — edit to describe image 3.jpeg]"
    }
  ],

  // Only verified certificates. Each item must include image, title, institution and date.
  certificates: [
    // {
    //   title: "Certificate title",
    //   institution: "Issuing institution",
    //   date: "Month Year",
    //   image: "assets/images/certificates/certificate-1.jpg",
    //   alt: "Description of the certificate"
    // }
  ],

  // Downloadable teaching materials library.
  // Valid categories: PDF Worksheets, Lesson Plans, PowerPoint Presentations,
  // Grammar Exercises, Reading Comprehension, Vocabulary, Revision Sheets.
  // Valid grades: Grade 6, Grade 7, Grade 8, Grade 9, Grade 10, Grade 11, Grade 12, All Grades.
  resources: [
    // {
    //   title: "Resource title",
    //   description: "What the resource contains.",
    //   category: "PDF Worksheets",
    //   grade: "Grade 8",
    //   topic: "Past simple",
    //   fileType: "PDF",
    //   preview: "assets/images/resources/resource-1.jpg", // image preview
    //   previewAlt: "Preview of resource 1",
    //   file: "assets/documents/worksheets/resource-1.pdf", // local relative path
    //   pdfPreview: "assets/documents/worksheets/resource-1.pdf" // optional; PDF opens in modal
    // }
    // For PowerPoint files, preview is an image and file is the .ppt/.pptx.
  ],

  // Sample interactive questions for the Learning Zone.
  // These are generic practice questions, NOT personal teaching materials
  // and NOT claims about classroom resources or outcomes.
  quizzes: {
    grammar: [
      {
        question: "She ___ to school every day.",
        options: ["go", "goes", "going", "gone"],
        answer: 1,
        explanation: "Use 'goes' with the third-person singular subject 'she' in the present simple."
      },
      {
        question: "They ___ watching TV when the phone rang.",
        options: ["are", "was", "were", "be"],
        answer: 2,
        explanation: "Use the past continuous 'were watching' with the plural subject 'they'."
      },
      {
        question: "I have lived in this city ___ 2020.",
        options: ["for", "since", "from", "during"],
        answer: 1,
        explanation: "Use 'since' with a specific starting point in time."
      }
    ],
    vocabulary: [
      {
        question: "Choose the word closest in meaning to 'ancient'.",
        options: ["Modern", "Very old", "Quick", "Noisy"],
        answer: 1,
        explanation: "'Ancient' means belonging to the distant past."
      },
      {
        question: "Choose the correct word: 'Please ___ your homework before Friday.'",
        options: ["do", "make", "take", "give"],
        answer: 0,
        explanation: "We normally 'do' homework."
      },
      {
        question: "What is the opposite of 'rare'?",
        options: ["Unusual", "Common", "Special", "Valuable"],
        answer: 1,
        explanation: "'Common' is the opposite of 'rare'."
      }
    ],
    fillBlanks: [
      {
        question: "Complete: 'If it rains tomorrow, we ___ at home.'",
        options: ["stay", "stays", "will stay", "stayed"],
        answer: 2,
        explanation: "This is a first conditional sentence: if + present, will + verb."
      },
      {
        question: "Complete: 'He is interested ___ learning English.'",
        options: ["in", "on", "at", "for"],
        answer: 0,
        explanation: "The fixed phrase is 'interested in'."
      },
      {
        question: "Complete: 'There ___ some milk in the fridge.'",
        options: ["are", "is", "were", "be"],
        answer: 1,
        explanation: "Use 'is' with the uncountable noun 'milk'."
      }
    ],
    correction: [
      {
        question: "Correct the sentence: 'She don't like coffee.'",
        options: ["She doesn't like coffee.", "She don't likes coffee.", "She isn't like coffee.", "She not like coffee."],
        answer: 0,
        explanation: "With 'she', use the auxiliary 'doesn't' followed by the base verb 'like'."
      },
      {
        question: "Correct the sentence: 'I am know him.'",
        options: ["I am knowing him.", "I know him.", "I knew him yesterday.", "I am know him."],
        answer: 1,
        explanation: "'Know' is normally a stative verb and is not used in the present continuous here."
      },
      {
        question: "Correct the sentence: 'He can to swim very well.'",
        options: ["He can swims very well.", "He can to swim very well.", "He can swim very well.", "He could to swim very well."],
        answer: 2,
        explanation: "After the modal 'can', use the base verb without 'to'."
      }
    ]
  }
};
