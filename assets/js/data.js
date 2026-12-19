/*
 * CENTRAL CONTENT DATA
 * ====================
 * Add gallery images and teaching resources here only.
 * The main HTML does not need to change when new content is added.
 *
 * Honesty rules:
 * - Only add real images and files you actually have.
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
  // Teaching gallery. Add each image to the correct category.
  // Valid categories: Presentations, Worksheets, Educational Designs,
  // Classroom Activities, Teaching Projects.
  gallery: [
    {
      category: "Presentations",
      src: "images/1.jpeg",
      alt: "A man wearing glasses and a white polo shirt stands in a classroom beside a projection screen displaying the heading '2- CONSISTENCY' and bullet points.",
      caption: "Classroom Management Training For Teachers"
    },
    {
      category: "Presentations",
      src: "images/3.jpeg",
      alt: "A man wearing glasses and a white polo shirt stands in a classroom with blue desks, Arabic wall posters, a German flag and a quote poster about education.",
      caption: "Classroom Management Training For Teachers"
    },
    {
      category: "Presentations",
      src: "images/2.jpeg",
      alt: "A man wearing glasses and a striped shirt stands in a classroom in front of a projection screen headed 'INTRODUCTION'; two seated people are visible in the foreground.",
      caption: "English Training Course for math and science teachers"
    }
  ],

  // Downloadable teaching materials library.
  // Valid categories: PDF Worksheets, Lesson Plans, PowerPoint Presentations,
  // Grammar Exercises, Reading Comprehension, Vocabulary, Revision Sheets.
  // Valid grades: Grade 6, Grade 7, Grade 8, Grade 9, Grade 10, Grade 11, Grade 12, All Grades.
  resources: [
    {
      title: "Relative Clauses & Relative Pronouns",
      description: "[Temporary description - edit in assets/js/data.js]",
      category: "PowerPoint Presentations",
      grade: "All Grades",
      topic: "Presentation",
      fileType: "PPTX",
      preview: "assets/images/resources/ppt-previews/Grammar.png",
      previewAlt: "Preview image of Grammar.pptx",
      file: "assets/documents/presentations/Grammar.pptx"
    },
    {
      title: "Vocabulary Lesson",
      description: "[Temporary description - edit in assets/js/data.js]",
      category: "PowerPoint Presentations",
      grade: "All Grades",
      topic: "Presentation",
      fileType: "PPTX",
      preview: "assets/images/resources/ppt-previews/Oxford-vocab-demo-M.Abdou.png",
      previewAlt: "Preview image of Oxford vocab demo M.Abdou.pptx",
      file: "assets/documents/presentations/Oxford vocab demo M.Abdou.pptx"
    },
    {
      title: "Past simple",
      description: "[Temporary description - edit in assets/js/data.js]",
      category: "PowerPoint Presentations",
      grade: "All Grades",
      topic: "Presentation",
      fileType: "PPTX",
      preview: "assets/images/resources/ppt-previews/Past-simple.png",
      previewAlt: "Preview image of Past simple.pptx",
      file: "assets/documents/presentations/Past simple.pptx"
    },
    {
      title: "Present_Continuous_Interactive_Classroom 2",
      description: "[Temporary description - edit in assets/js/data.js]",
      category: "PowerPoint Presentations",
      grade: "All Grades",
      topic: "Presentation",
      fileType: "PPTX",
      preview: "assets/images/resources/ppt-previews/Present_Continuous_Interactive_Classroom-2.png",
      previewAlt: "Preview image of Present_Continuous_Interactive_Classroom 2.pptx",
      file: "assets/documents/presentations/Present_Continuous_Interactive_Classroom 2.pptx"
    },
    {
      title: "Present_Continuous_Interactive_Classroom",
      description: "[Temporary description - edit in assets/js/data.js]",
      category: "PowerPoint Presentations",
      grade: "All Grades",
      topic: "Presentation",
      fileType: "PPTX",
      preview: "assets/images/resources/ppt-previews/Present_Continuous_Interactive_Classroom.png",
      previewAlt: "Preview image of Present_Continuous_Interactive_Classroom.pptx",
      file: "assets/documents/presentations/Present_Continuous_Interactive_Classroom.pptx"
    },
    {
      title: "Reading",
      description: "[Temporary description - edit in assets/js/data.js]",
      category: "PowerPoint Presentations",
      grade: "All Grades",
      topic: "Presentation",
      fileType: "PPTX",
      preview: "assets/images/resources/ppt-previews/Reading.png",
      previewAlt: "Preview image of Reading.pptx",
      file: "assets/documents/presentations/Reading.pptx"
    },
    {
      title: "The 4 English skills",
      description: "[Temporary description - edit in assets/js/data.js]",
      category: "PowerPoint Presentations",
      grade: "All Grades",
      topic: "Presentation",
      fileType: "PPTX",
      preview: "assets/images/resources/ppt-previews/The-4-English-skills.png",
      previewAlt: "Preview image of The 4 English skills.pptx",
      file: "assets/documents/presentations/The 4 English skills.pptx"
    },
    {
      title: "Training Course 1",
      description: "[Temporary description - edit in assets/js/data.js]",
      category: "PowerPoint Presentations",
      grade: "All Grades",
      topic: "Presentation",
      fileType: "PPTX",
      preview: "assets/images/resources/ppt-previews/Training-Course-1.png",
      previewAlt: "Preview image of Training Course 1.pptx",
      file: "assets/documents/presentations/Training Course 1.pptx"
    },
    {
      title: "Present Simple",
      description: "present simple",
      category: "Grammar Exercises",
      grade: "All Grades",
      topic: "Grammar",
      fileType: "IMAGE",
      preview: "images/5.jpeg",
      previewAlt: "Teaching material image for present simple."
    },
    {
      title: "Present Continuous",
      description: "present continuous",
      category: "Grammar Exercises",
      grade: "All Grades",
      topic: "Grammar",
      fileType: "IMAGE",
      preview: "images/6.jpg",
      previewAlt: "Teaching material image for present continuous."
    },
    {
      title: "Past Simple",
      description: "past simple",
      category: "Grammar Exercises",
      grade: "All Grades",
      topic: "Grammar",
      fileType: "IMAGE",
      preview: "images/7.jpeg",
      previewAlt: "Teaching material image for past simple."
    },
    {
      title: "Past Continuous",
      description: "past continuous",
      category: "Grammar Exercises",
      grade: "All Grades",
      topic: "Grammar",
      fileType: "IMAGE",
      preview: "images/8.jpeg",
      previewAlt: "Teaching material image for past continuous."
    },
    {
      title: "Future Simple",
      description: "future simple",
      category: "Grammar Exercises",
      grade: "All Grades",
      topic: "Grammar",
      fileType: "IMAGE",
      preview: "images/9.jpeg",
      previewAlt: "Teaching material image for future simple."
    },
    {
      title: "General Vocabulary 1",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/10.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 2",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/11.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 3",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/12.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 4",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/13.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 5",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/14.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 6",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/15.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 7",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/16.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 8",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/17.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 9",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/18.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 10",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/19.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 11",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/20.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 12",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/21.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 13",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/22.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 14",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/23.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 15",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/24.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 16",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/25.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 17",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/26.png",
      previewAlt: "Teaching material image for general vocabulary."
    },
    {
      title: "General Vocabulary 18",
      description: "general vocab",
      category: "Vocabulary",
      grade: "All Grades",
      topic: "Vocabulary",
      fileType: "IMAGE",
      preview: "images/27.png",
      previewAlt: "Teaching material image for general vocabulary."
    }
  ],

  // Sample interactive questions for the Learning Zone.
  // These are generic practice questions, NOT personal teaching materials
  // and NOT claims about classroom resources or outcomes.
  // Questions are ordered from easier A1 items to more demanding B2 items.
  // The `level` field is ordering metadata only; the quiz UI does not display it.
  quizzes: {
    grammar: [
      {
        level: "A1",
        question: "She ___ to school every day.",
        options: ["go", "goes", "going", "gone"],
        answer: 1,
        explanation: "Use 'goes' with the third-person singular subject 'she' in the present simple."
      },
      {
        level: "A1",
        question: "They ___ in a small village.",
        options: ["lives", "live", "living", "lived"],
        answer: 1,
        explanation: "Use the base verb 'live' with the plural subject 'they' in the present simple."
      },
      {
        level: "A1",
        question: "___ you like tea?",
        options: ["Do", "Does", "Are", "Is"],
        answer: 0,
        explanation: "Present simple questions with 'you' use the auxiliary 'Do'."
      },
      {
        level: "A1",
        question: "Look! The baby ___.",
        options: ["sleeps", "is sleeping", "slept", "sleep"],
        answer: 1,
        explanation: "'Look!' signals an action happening now, so use the present continuous 'is sleeping'."
      },
      {
        level: "A2",
        question: "I ___ to the cinema yesterday.",
        options: ["go", "went", "have gone", "will go"],
        answer: 1,
        explanation: "'Yesterday' is a finished past time, so use the past simple 'went'."
      },
      {
        level: "A2",
        question: "When ___ you finish your project?",
        options: ["do", "did", "are", "will"],
        answer: 1,
        explanation: "A finished past action in a question uses 'did' with the base verb 'finish'."
      },
      {
        level: "A2",
        question: "I ___ call you tomorrow.",
        options: ["will", "am", "was", "did"],
        answer: 0,
        explanation: "Use 'will' with the base verb for a future simple decision."
      },
      {
        level: "A2",
        question: "___ you send me the file tomorrow?",
        options: ["Will", "Do", "Did", "Are"],
        answer: 0,
        explanation: "Future simple questions use 'Will + subject + base verb'."
      },
      {
        level: "A2",
        question: "We ___ a test at the moment.",
        options: ["take", "are taking", "took", "takes"],
        answer: 1,
        explanation: "'At the moment' refers to an action in progress now; use 'are taking'."
      },
      {
        level: "A2",
        question: "Listen! Someone ___ the piano.",
        options: ["plays", "is playing", "played", "play"],
        answer: 1,
        explanation: "'Listen!' introduces an action happening now, so use the present continuous."
      },
      {
        level: "B1",
        question: "They ___ watching TV when the phone rang.",
        options: ["are", "was", "were", "be"],
        answer: 2,
        explanation: "Use the past continuous 'were watching' with the plural subject 'they'."
      },
      {
        level: "B1",
        question: "He ___ not attend the meeting last week.",
        options: ["do", "does", "did", "was"],
        answer: 2,
        explanation: "Past simple negatives use 'did not' followed by the base verb 'attend'."
      },
      {
        level: "B1",
        question: "I ___ my homework when the lights went out.",
        options: ["do", "was doing", "am doing", "did"],
        answer: 1,
        explanation: "A longer action interrupted by another past action uses the past continuous 'was doing'."
      },
      {
        level: "B2",
        question: "While we ___, it started to rain.",
        options: ["walk", "were walking", "are walking", "walked"],
        answer: 1,
        explanation: "Use the past continuous 'were walking' for the longer background action in a complex sentence."
      },
      {
        level: "B2",
        question: "I ___ be late; the meeting starts at nine.",
        options: ["will", "won't", "am not", "didn't"],
        answer: 1,
        explanation: "The future simple negative 'won't be' expresses that something will not happen."
      }
    ],
    vocabulary: [
      {
        level: "A1",
        question: "Choose the correct word: 'Please ___ your homework before Friday.'",
        options: ["do", "make", "take", "give"],
        answer: 0,
        explanation: "We normally 'do' homework."
      },
      {
        level: "A1",
        question: "Choose the correct word: 'Please ___ the door when you leave.'",
        options: ["lock", "break", "paint", "carry"],
        answer: 0,
        explanation: "You 'lock' a door to secure it."
      },
      {
        level: "A2",
        question: "Choose the word closest in meaning to 'brief'.",
        options: ["Short", "Difficult", "Loud", "Expensive"],
        answer: 0,
        explanation: "'Brief' means short in time or length."
      },
      {
        level: "A2",
        question: "What is the opposite of 'ancient'?",
        options: ["Very old", "Modern", "Historic", "Traditional"],
        answer: 1,
        explanation: "'Modern' is the opposite of 'ancient'."
      },
      {
        level: "A2",
        question: "What is the opposite of 'generous'?",
        options: ["Kind", "Selfish", "Helpful", "Polite"],
        answer: 1,
        explanation: "'Selfish' is the opposite of 'generous'."
      },
      {
        level: "A2",
        question: "Choose the correct word: 'She has a large ___ of books.'",
        options: ["collection", "group", "team", "pair"],
        answer: 0,
        explanation: "A set of books kept together is a 'collection'."
      },
      {
        level: "A2",
        question: "Choose the correct word: 'We need to ___ a decision before Friday.'",
        options: ["make", "do", "take", "give"],
        answer: 0,
        explanation: "The standard phrase is 'make a decision'."
      },
      {
        level: "A2",
        question: "Choose the word closest in meaning to 'enormous'.",
        options: ["Tiny", "Very large", "Quick", "Quiet"],
        answer: 1,
        explanation: "'Enormous' means extremely large."
      },
      {
        level: "A2",
        question: "Choose the correct word: 'He is afraid ___ spiders.'",
        options: ["of", "from", "with", "at"],
        answer: 0,
        explanation: "The correct phrase is 'afraid of'."
      },
      {
        level: "B1",
        question: "Choose the word closest in meaning to 'ancient'.",
        options: ["Modern", "Very old", "Quick", "Noisy"],
        answer: 1,
        explanation: "'Ancient' means belonging to the distant past."
      },
      {
        level: "B1",
        question: "What is the opposite of 'rare'?",
        options: ["Unusual", "Common", "Special", "Valuable"],
        answer: 1,
        explanation: "'Common' is the opposite of 'rare'."
      },
      {
        level: "B1",
        question: "Choose the word closest in meaning to 'reliable'.",
        options: ["Dependable", "Temporary", "Careless", "Expensive"],
        answer: 0,
        explanation: "'Reliable' means dependable or trustworthy."
      },
      {
        level: "B1",
        question: "What is the opposite of 'increase'?",
        options: ["Grow", "Decrease", "Improve", "Continue"],
        answer: 1,
        explanation: "'Decrease' is the opposite of 'increase'."
      },
      {
        level: "B2",
        question: "Choose the word closest in meaning to 'obtain'.",
        options: ["Get", "Lose", "Forget", "Avoid"],
        answer: 0,
        explanation: "'Obtain' means to get or receive something; it is more formal than 'get'."
      },
      {
        level: "B2",
        question: "What is the opposite of 'flexible'?",
        options: ["Rigid", "Soft", "Useful", "Simple"],
        answer: 0,
        explanation: "'Rigid' is the opposite of 'flexible', especially when describing rules or attitudes."
      }
    ],
    fillBlanks: [
      {
        level: "A1",
        question: "Complete: 'There ___ some milk in the fridge.'",
        options: ["are", "is", "were", "be"],
        answer: 1,
        explanation: "Use 'is' with the uncountable noun 'milk'."
      },
      {
        level: "A1",
        question: "Complete: 'There aren't ___ apples left.'",
        options: ["some", "any", "much", "a"],
        answer: 1,
        explanation: "Use 'any' in negative sentences with plural countable nouns."
      },
      {
        level: "A2",
        question: "Complete: 'He is interested ___ learning English.'",
        options: ["in", "on", "at", "for"],
        answer: 0,
        explanation: "The fixed phrase is 'interested in'."
      },
      {
        level: "A2",
        question: "Complete: 'She is good ___ maths.'",
        options: ["at", "in", "on", "with"],
        answer: 0,
        explanation: "The correct phrase is 'good at'."
      },
      {
        level: "A2",
        question: "Complete: 'He has been here ___ 9 o'clock.'",
        options: ["for", "since", "from", "during"],
        answer: 1,
        explanation: "Use 'since' with a specific starting point in time."
      },
      {
        level: "A2",
        question: "Complete: 'My brother is afraid ___ the dark.'",
        options: ["of", "about", "with", "for"],
        answer: 0,
        explanation: "The correct phrase is 'afraid of'."
      },
      {
        level: "A2",
        question: "Complete: 'We arrived ___ the station late.'",
        options: ["at", "in", "on", "to"],
        answer: 0,
        explanation: "Use 'at' for a specific point such as a station."
      },
      {
        level: "A2",
        question: "Complete: 'I have never ___ to Egypt before.'",
        options: ["be", "been", "being", "am"],
        answer: 1,
        explanation: "The present perfect uses the past participle 'been' after 'have'."
      },
      {
        level: "B1",
        question: "Complete: 'If it rains tomorrow, we ___ at home.'",
        options: ["stay", "stays", "will stay", "stayed"],
        answer: 2,
        explanation: "This is a first conditional sentence: if + present, will + verb."
      },
      {
        level: "B1",
        question: "Complete: 'She ___ TV when I called her.'",
        options: ["watches", "watched", "was watching", "is watching"],
        answer: 2,
        explanation: "Use the past continuous for an action in progress when another action happened."
      },
      {
        level: "B1",
        question: "Complete: 'You ___ smoke here; it is forbidden.'",
        options: ["mustn't", "needn't", "don't have to", "might not"],
        answer: 0,
        explanation: "'Mustn't' expresses prohibition, not just lack of necessity."
      },
      {
        level: "B2",
        question: "Complete: 'I look forward to ___ you soon.'",
        options: ["see", "seeing", "saw", "seen"],
        answer: 1,
        explanation: "After 'look forward to', use the -ing form 'seeing'."
      },
      {
        level: "B2",
        question: "Complete: 'If I ___ more time, I would travel more.'",
        options: ["have", "had", "will have", "am having"],
        answer: 1,
        explanation: "This second conditional sentence uses 'if + past simple'."
      },
      {
        level: "B2",
        question: "Complete: 'He suggested ___ a break.'",
        options: ["take", "taking", "to take", "takes"],
        answer: 1,
        explanation: "After 'suggest', use the -ing form 'taking'."
      },
      {
        level: "B2",
        question: "Complete: 'By the time we arrived, the film ___.'",
        options: ["started", "had started", "starts", "will start"],
        answer: 1,
        explanation: "Use the past perfect for the earlier completed action."
      }
    ],
    correction: [
      {
        level: "A1",
        question: "Correct the sentence: 'He can to swim very well.'",
        options: ["He can swims very well.", "He can to swim very well.", "He can swim very well.", "He could to swim very well."],
        answer: 2,
        explanation: "After the modal 'can', use the base verb without 'to'."
      },
      {
        level: "A1",
        question: "Correct the sentence: 'She go to school by bus every day.'",
        options: ["She is go to school by bus every day.", "She goes to school by bus every day.", "She went to school by bus every day.", "She going to school by bus every day."],
        answer: 1,
        explanation: "The present simple with 'she' uses the verb form 'goes'."
      },
      {
        level: "A1",
        question: "Correct the sentence: 'I am not like coffee.'",
        options: ["I am not like coffee.", "I doesn't like coffee.", "I don't like coffee.", "I am not liking coffee."],
        answer: 2,
        explanation: "Use the auxiliary 'don't' with 'I' in the present simple negative."
      },
      {
        level: "A1",
        question: "Correct the sentence: 'She can sings very well.'",
        options: ["She can sings very well.", "She can to sing very well.", "She could sings very well.", "She can sing very well."],
        answer: 3,
        explanation: "After the modal 'can', use the base verb 'sing'."
      },
      {
        level: "A2",
        question: "Correct the sentence: 'She don't like coffee.'",
        options: ["She doesn't like coffee.", "She don't likes coffee.", "She isn't like coffee.", "She not like coffee."],
        answer: 0,
        explanation: "With 'she', use the auxiliary 'doesn't' followed by the base verb 'like'."
      },
      {
        level: "A2",
        question: "Correct the sentence: 'He don't plays football.'",
        options: ["He don't play football.", "He doesn't play football.", "He isn't play football.", "He doesn't plays football."],
        answer: 1,
        explanation: "With 'he', use 'doesn't' followed by the base verb 'play'."
      },
      {
        level: "A2",
        question: "Correct the sentence: 'They was watching TV.'",
        options: ["They was watch TV.", "They are watching TV.", "They were watching TV.", "They watched TV."],
        answer: 2,
        explanation: "The plural subject 'they' takes 'were' in the past continuous."
      },
      {
        level: "A2",
        question: "Correct the sentence: 'I didn't went to class yesterday.'",
        options: ["I didn't go to class yesterday.", "I didn't went to class yesterday.", "I wasn't go to class yesterday.", "I don't went to class yesterday."],
        answer: 0,
        explanation: "After 'didn't', use the base verb 'go'."
      },
      {
        level: "A2",
        question: "Correct the sentence: 'He is interested on English.'",
        options: ["He is interested on English.", "He is interesting in English.", "He interest in English.", "He is interested in English."],
        answer: 3,
        explanation: "The correct phrase is 'interested in'."
      },
      {
        level: "A2",
        question: "Correct the sentence: 'The children is playing outside.'",
        options: ["The children is playing outside.", "The children was playing outside.", "The children play outside.", "The children are playing outside."],
        answer: 3,
        explanation: "The plural subject 'children' takes 'are' in the present continuous."
      },
      {
        level: "A2",
        question: "Correct the sentence: 'He did not watched the film.'",
        options: ["He did not watched the film.", "He did not watch the film.", "He does not watched the film.", "He was not watch the film."],
        answer: 1,
        explanation: "After 'did not', use the base verb 'watch'."
      },
      {
        level: "B1",
        question: "Correct the sentence: 'There are much water in the bottle.'",
        options: ["There are many water in the bottle.", "There is many water in the bottle.", "There is much water in the bottle.", "There are much waters in the bottle."],
        answer: 2,
        explanation: "'Water' is uncountable, so use 'is' with 'much'."
      },
      {
        level: "B1",
        question: "Correct the sentence: 'We will going to visit them tomorrow.'",
        options: ["We will going to visit them tomorrow.", "We will goes to visit them tomorrow.", "We are go to visit them tomorrow.", "We are going to visit them tomorrow."],
        answer: 3,
        explanation: "Use 'are going to' with the -ing form for a future plan."
      },
      {
        level: "B1",
        question: "Correct the sentence: 'She has went to the library.'",
        options: ["She has went to the library.", "She has gone to the library.", "She has going to the library.", "She is went to the library."],
        answer: 1,
        explanation: "The past participle of 'go' is 'gone'."
      },
      {
        level: "B2",
        question: "Correct the sentence: 'I am know him.'",
        options: ["I am knowing him.", "I know him.", "I knew him yesterday.", "I am know him."],
        answer: 1,
        explanation: "'Know' is normally a stative verb and is not used in the present continuous here."
      }
    ]
  }
};
