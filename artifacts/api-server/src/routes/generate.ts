import { Router } from "express";
import { GenerateResourceBody } from "@workspace/api-zod";

const router = Router();

type GenerateParams = {
  resourceType: string;
  curriculum: string;
  grade: string;
  studentAge?: string;
  englishLevel?: string;
  topic: string;
  lessonDuration?: string;
  specialInstructions?: string;
  studentName?: string;
  numberOfItems?: number;
};

function getDefaultVocab(topic: string) {
  return [
    { word: "comprehend", definition: "To understand something fully", example: `Students will comprehend the key ideas about ${topic}.` },
    { word: "analyse", definition: "To examine something in detail", example: `We will analyse the main concepts related to ${topic}.` },
    { word: "context", definition: "The circumstances or background of a situation", example: "Read the sentence in context to understand its meaning." },
    { word: "evaluate", definition: "To judge or assess the value or quality of something", example: `Evaluate what you have learned about ${topic}.` },
    { word: "infer", definition: "To conclude from evidence rather than explicit statements", example: "What can you infer from the information provided?" },
  ];
}

function generateWorksheet(p: GenerateParams) {
  return {
    title: `Worksheet: ${p.topic}`,
    objectives: [
      `Identify and explain key concepts related to ${p.topic}.`,
      `Demonstrate understanding through structured written tasks.`,
      `Apply vocabulary in context with confidence.`,
      `Develop critical thinking skills through analysis.`,
    ],
    teacherNotes: `This worksheet is designed for ${p.grade} students following the ${p.curriculum} curriculum. Target proficiency: ${p.englishLevel ?? "Intermediate"}. Estimated time: ${p.lessonDuration ?? "60 minutes"}. Provide sentence starters for lower-ability students and extension questions for advanced learners.${p.specialInstructions ? ` Teacher note: ${p.specialInstructions}.` : ""}`,
    activities: [
      { title: "Warm-Up: Prior Knowledge Activation", description: `Activate what students already know about ${p.topic}.`, instructions: [`Write three things you know about ${p.topic}.`, "Share your ideas with a partner.", "Discuss as a class — what would you like to learn?"], duration: "10 min" },
      { title: "Reading & Comprehension", description: `Read the passage about ${p.topic} and answer questions.`, instructions: ["Read the passage carefully.", "Underline unfamiliar words.", "Answer comprehension questions in full sentences.", "Compare answers with a partner."], duration: "20 min" },
      { title: "Language Focus", description: "Practise key vocabulary and language structures.", instructions: ["Match vocabulary words to their definitions.", "Complete gap-fill sentences using the correct word.", "Write your own sentences using three vocabulary words."], duration: "15 min" },
      { title: "Writing Task", description: `Write a structured response about ${p.topic}.`, instructions: [`Use the sentence starters to write about ${p.topic}.`, "Include at least three vocabulary words.", "Proofread for spelling and grammar."], duration: "15 min" },
    ],
    vocabulary: getDefaultVocab(p.topic),
    assessment: `Formative: observe participation and provide verbal feedback. Summative: collect and mark writing task using a content and language rubric. Use results to identify students needing support or extension.`,
    homework: `Complete any unfinished tasks. Write a short paragraph (5–8 sentences) about ${p.topic} using at least four vocabulary words. Read an article on the topic and bring one interesting fact to the next lesson.`,
    flashcards: [], rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: null, certificateText: null, letterBody: null,
  };
}

function generateLessonPlan(p: GenerateParams) {
  return {
    title: `Lesson Plan: ${p.topic}`,
    objectives: [
      `Students will understand the core concepts of ${p.topic}.`,
      `Students will use ${p.englishLevel ?? "Intermediate"}-level language accurately.`,
      `Students will demonstrate learning through guided and independent tasks.`,
      `Students will reflect on their progress and set personal learning goals.`,
    ],
    teacherNotes: `${p.curriculum} lesson plan for ${p.grade}. Duration: ${p.lessonDuration ?? "60 minutes"}. Prepare visual aids, printed worksheets and any required materials before the lesson. Differentiate for mixed ability groups.${p.specialInstructions ? ` Additional instructions: ${p.specialInstructions}.` : ""}`,
    activities: [
      { title: "Introduction & Objectives (10 min)", description: "Orient students to the lesson and activate prior knowledge.", instructions: [`Introduce topic: ${p.topic}. Write lesson objectives on the board.`, "Ask: What do you already know? (Think-Pair-Share)", "Clarify misconceptions and set expectations."], duration: "10 min" },
      { title: "Direct Instruction (15 min)", description: `Present core content about ${p.topic}.`, instructions: ["Present key content using board/slides/visual aids.", "Use real-world examples to support understanding.", "Check comprehension with targeted questions throughout."], duration: "15 min" },
      { title: "Guided Practice (20 min)", description: "Students practise new skills with teacher support.", instructions: ["Guide students through the first task together.", "Monitor and provide corrective feedback.", "Encourage peer discussion and collaboration."], duration: "20 min" },
      { title: "Independent Practice (10 min)", description: "Students apply their learning independently.", instructions: ["Students complete the independent task.", "Teacher circulates and provides targeted support.", "Early finishers attempt the extension activity."], duration: "10 min" },
      { title: "Closure & Exit Ticket (5 min)", description: "Consolidate learning and check understanding.", instructions: ["Review lesson objectives: were they met?", "Exit ticket: students write one thing they learned.", "Preview homework and next lesson."], duration: "5 min" },
    ],
    vocabulary: getDefaultVocab(p.topic),
    assessment: `Formative assessment throughout via questioning and observation. Exit ticket at lesson close. Summative: mark independent task with rubric.`,
    homework: `Review vocabulary list. Write 5–8 sentences on ${p.topic}. Read one related article and prepare a fact to share next class.`,
    flashcards: [], rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: null, certificateText: null, letterBody: null,
  };
}

function generateQuiz(p: GenerateParams) {
  const n = p.numberOfItems ?? 10;
  return {
    title: `Quiz: ${p.topic}`,
    objectives: [
      `Assess student knowledge of ${p.topic}.`,
      `Test use of key vocabulary in context.`,
      `Evaluate ability to construct well-formed written responses.`,
    ],
    teacherNotes: `${p.curriculum} quiz for ${p.grade}. ${n} questions across multiple sections. Allow ${p.lessonDuration ?? "40 minutes"}. Calculators not permitted unless specified. Distribute mark scheme after completion.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [
      { title: `Section A: Multiple Choice (${Math.ceil(n / 3)} questions)`, description: `Test knowledge of ${p.topic} through multiple choice.`, instructions: [`Circle the correct answer for each question about ${p.topic}.`, "Each question is worth 1 mark.", "Work independently and in silence."], duration: "10 min" },
      { title: `Section B: True or False (${Math.ceil(n / 3)} questions)`, description: "Assess understanding of key facts.", instructions: [`Read each statement about ${p.topic}.`, "Write TRUE or FALSE next to each statement.", "If FALSE, rewrite the statement correctly."], duration: "10 min" },
      { title: `Section C: Short Answer (${Math.floor(n / 3)} questions)`, description: "Demonstrate understanding through written responses.", instructions: [`Answer each question about ${p.topic} in 1–2 sentences.`, "Use key vocabulary in your answers.", "Each question is worth 2 marks."], duration: "15 min" },
      { title: "Section D: Extended Response", description: "Write a structured paragraph demonstrating deep understanding.", instructions: [`Write a well-structured paragraph about ${p.topic}.`, "Include: a topic sentence, supporting details, and a conclusion.", "Use at least three vocabulary words from the lesson."], duration: "10 min" },
    ],
    vocabulary: getDefaultVocab(p.topic),
    assessment: `Total marks: ${n + 10}. Mark each section individually. Review common errors with the class after marking. Use results to plan remedial or extension activities.`,
    homework: `Review any incorrect answers and write corrections. Reread the relevant notes or chapter on ${p.topic}.`,
    flashcards: [], rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: null, certificateText: null, letterBody: null,
  };
}

function generateReadingPassage(p: GenerateParams) {
  return {
    title: `Reading Passage: ${p.topic}`,
    objectives: [
      `Read and understand a text about ${p.topic}.`,
      `Identify main ideas, supporting details and author's purpose.`,
      `Infer meaning of unfamiliar vocabulary from context.`,
      `Respond critically and personally to the text.`,
    ],
    teacherNotes: `${p.curriculum} reading activity for ${p.grade}. Allow ${p.lessonDuration ?? "50 minutes"} total. Pre-teach key vocabulary before reading. Encourage annotation. Use the pre-reading discussion to activate schema.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [
      { title: "Pre-Reading: Prediction (5 min)", description: "Activate prior knowledge before reading.", instructions: [`Look at the title. What do you think this passage is about?`, "Write two questions you hope the text will answer.", "Share predictions with a partner."], duration: "5 min" },
      { title: "First Reading: Global Understanding (10 min)", description: "Read for overall meaning.", instructions: [`Read the passage about ${p.topic} once without stopping.`, "Do not look up unknown words — focus on overall meaning.", "After reading, write one sentence summarising the main idea."], duration: "10 min" },
      { title: "Second Reading: Detailed Comprehension (20 min)", description: "Read carefully and answer questions.", instructions: ["Read again, more carefully.", "Underline key information. Circle unfamiliar vocabulary.", "Answer comprehension questions in full sentences."], duration: "20 min" },
      { title: "Post-Reading: Critical Response (15 min)", description: "Respond critically and personally.", instructions: ["Discuss: What is the author's purpose? Who is the audience?", `Write a personal response: What did you find most interesting about ${p.topic}?`, "Extension: Research one fact and share with the class."], duration: "15 min" },
    ],
    vocabulary: getDefaultVocab(p.topic),
    assessment: `Mark comprehension questions using the answer key. Award marks for specific evidence from the text. Personal response marked holistically for engagement and expression.`,
    homework: `Write a short summary (5–7 sentences) of the passage in your own words. Research one additional fact about ${p.topic} to share next lesson.`,
    flashcards: [], rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: null, certificateText: null, letterBody: null,
  };
}

function generateVocabularyList(p: GenerateParams) {
  const n = p.numberOfItems ?? 10;
  const words = getDefaultVocab(p.topic);
  const extras = [
    { word: "elaborate", definition: "To explain or describe something in more detail", example: "Please elaborate on your answer." },
    { word: "justify", definition: "To give reasons or evidence to support a statement", example: "Justify your choice using examples from the text." },
    { word: "synthesise", definition: "To combine information from multiple sources", example: "Synthesise what you have learned into a clear summary." },
    { word: "interpret", definition: "To explain the meaning of something", example: "How do you interpret this phrase?" },
    { word: "significant", definition: "Important or meaningful", example: "This is a significant development in the story." },
  ];
  const allWords = [...words, ...extras].slice(0, n);
  return {
    title: `Vocabulary List: ${p.topic}`,
    objectives: [
      `Learn and use ${n} key vocabulary words related to ${p.topic}.`,
      `Understand definitions and usage in context.`,
      `Apply words accurately in speaking and writing tasks.`,
    ],
    teacherNotes: `${p.curriculum} vocabulary for ${p.grade}. Allow ${p.lessonDuration ?? "45 minutes"}. Pre-teach any pronunciation challenges. Encourage students to create their own example sentences.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [
      { title: "Introduction: Preview & Predict (10 min)", description: `Preview all ${n} vocabulary words.`, instructions: [`Look through all words for ${p.topic}.`, "Try to match each word to its definition before checking.", "Highlight words you already know vs. new words."], duration: "10 min" },
      { title: "Definition & Context Study (15 min)", description: "Study each definition and example carefully.", instructions: ["Read each definition carefully.", "Identify the part of speech (noun, verb, adjective, etc.).", "Find the example sentence and note how the word is used."], duration: "15 min" },
      { title: "Application Activities (15 min)", description: "Use vocabulary in speaking and writing.", instructions: ["Write an original sentence for 5 words.", "Quiz a partner on definitions without looking.", "Create a word map for your three favourite words."], duration: "15 min" },
      { title: "Review Game (5 min)", description: "Consolidate learning through a quick game.", instructions: ["'Define It': one student reads the definition, others guess the word.", "Award a point per correct answer.", "Review any words that caused difficulty."], duration: "5 min" },
    ],
    vocabulary: allWords,
    assessment: `Vocabulary quiz at the start of the next lesson. Students write definitions and example sentences for 5 selected words from the list.`,
    homework: `Study all vocabulary words. Write a short paragraph using at least 5 words from the list correctly. Test yourself on definitions without looking.`,
    flashcards: [], rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: null, certificateText: null, letterBody: null,
  };
}

function generateFlashcards(p: GenerateParams) {
  const n = p.numberOfItems ?? 10;
  const baseWords = getDefaultVocab(p.topic);
  const extras = [
    { word: "elaborate", definition: "To explain in more detail", example: "Can you elaborate on that point?" },
    { word: "justify", definition: "To give reasons to support a statement", example: "Justify your answer with evidence." },
    { word: "synthesise", definition: "To combine information from multiple sources", example: "Synthesise the information into a paragraph." },
    { word: "interpret", definition: "To explain the meaning of something", example: "Interpret this quote in your own words." },
    { word: "significant", definition: "Important or meaningful", example: "This is a significant part of the story." },
  ];
  const allWords = [...baseWords, ...extras].slice(0, n);
  const flashcards = allWords.map((w) => ({
    front: w.word,
    back: w.definition,
    hint: w.example ?? null,
  }));

  return {
    title: `Flashcards: ${p.topic}`,
    objectives: [`Memorise and recall ${n} key vocabulary words related to ${p.topic}.`, "Test knowledge through active recall practice."],
    teacherNotes: `${p.grade} flashcard set — ${p.curriculum}. Use for spaced repetition, partner quizzing or classroom games. Print double-sided for physical cards.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [
      { title: "Study Round", description: "Review all flashcards carefully.", instructions: ["Read the front (word). Try to recall the definition before flipping.", "Click/flip to check the back.", "Sort into two piles: 'Know it' and 'Still learning'."], duration: "15 min" },
      { title: "Partner Quiz", description: "Test each other.", instructions: ["Partner A holds the card and reads the front.", "Partner B gives the definition from memory.", "Switch roles after 5 cards."], duration: "10 min" },
    ],
    vocabulary: allWords,
    assessment: "Self-assessment: how many could you define without looking? Aim for 80% accuracy.",
    homework: `Practise flashcards nightly for 5 minutes. Aim to know all ${n} definitions by the next lesson.`,
    flashcards,
    rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: null, certificateText: null, letterBody: null,
  };
}

function generateCertificate(p: GenerateParams) {
  const name = p.studentName ?? "Student Name";
  const certText = `This is to certify that\n\n${name}\n\nhas successfully completed\n\n${p.topic}\n\n${p.curriculum} — ${p.grade}\n\nAwarded with distinction for outstanding effort and achievement.\n\nDate: ${new Date().toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}`;
  return {
    title: `Certificate of Achievement: ${p.topic}`,
    objectives: [`Recognise the achievement of ${name} in ${p.topic}.`],
    teacherNotes: `Print on premium paper for best results. Sign and date before presenting. Consider a brief ceremony to honour the recipient.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [],
    vocabulary: [],
    assessment: "N/A — this is a certificate of achievement.",
    homework: "N/A",
    flashcards: [], rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: null,
    certificateText: certText,
    letterBody: null,
  };
}

function generateClassroomGame(p: GenerateParams) {
  return {
    title: `Classroom Game: ${p.topic}`,
    objectives: [
      `Reinforce knowledge of ${p.topic} in a fun, engaging way.`,
      "Build confidence through low-stakes competitive activity.",
      "Encourage collaboration and peer learning.",
    ],
    teacherNotes: `${p.curriculum} game for ${p.grade}. Duration: ${p.lessonDuration ?? "30 minutes"}. Suitable for groups of 2–6. Prepare all materials in advance. Manage noise levels proactively.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [
      { title: "Game 1: Quiz Buzzer", description: `Competitive Q&A about ${p.topic}.`, instructions: ["Divide class into teams of 3–4.", "Teacher reads a question about the topic.", "First team to raise their hand and answer correctly wins a point.", "Play 10 rounds. The team with the most points wins."], duration: "15 min" },
      { title: "Game 2: Vocabulary Pictionary", description: "Draw and guess vocabulary words.", instructions: ["Write vocabulary words on slips of paper.", "One student draws the word silently. Their team guesses.", "30 seconds per word. 1 point per correct guess.", "Rotate drawer each round."], duration: "15 min" },
    ],
    vocabulary: getDefaultVocab(p.topic),
    assessment: "Informal — observe participation and enthusiasm. Note students who struggle for follow-up support.",
    homework: "Review the vocabulary words practised in today's game.",
    flashcards: [], rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: `GAME RULES — ${p.topic}\n\nQuiz Buzzer Rules:\n• Divide into equal teams.\n• Teacher reads each question aloud.\n• First team to signal correctly wins the point.\n• No shouting out — only the signalling team may answer.\n• In case of a wrong answer, the other team may attempt.\n• After 10 rounds, the team with the most points wins.\n\nVocabulary Pictionary Rules:\n• Write each vocabulary word on a separate slip of paper.\n• The active drawer picks a slip and draws the concept (no words, no speaking).\n• Their team has 30 seconds to guess the word.\n• 1 point is awarded for each correct guess within the time limit.\n• Rotate the drawer clockwise after each round.\n• The team with the most points at the end wins.`,
    certificateText: null,
    letterBody: null,
  };
}

function generateHomework(p: GenerateParams) {
  return {
    title: `Homework Assignment: ${p.topic}`,
    objectives: [
      `Consolidate classroom learning about ${p.topic} independently.`,
      `Practise key vocabulary and language structures at home.`,
      `Develop independent study habits.`,
    ],
    teacherNotes: `${p.curriculum} homework for ${p.grade}. Estimated time: ${p.lessonDuration ?? "30 minutes"}. Assign after the relevant lesson. Collect and mark at the start of the next class.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [
      { title: "Task 1: Vocabulary Review", description: "Practise vocabulary words from class.", instructions: [`Write the definition of each vocabulary word in your own words.`, "Write a sentence for each word.", "Test yourself without looking at your notes."], duration: "10 min" },
      { title: "Task 2: Written Response", description: `Write a structured response about ${p.topic}.`, instructions: [`Write a paragraph (6–8 sentences) about ${p.topic}.`, "Include: a topic sentence, three supporting points, and a conclusion.", "Use at least four vocabulary words from the lesson."], duration: "15 min" },
      { title: "Task 3: Research (Extension)", description: "Find out more about the topic.", instructions: [`Find one interesting fact about ${p.topic} that was not covered in class.`, "Write it down with its source (book, website, etc.).", "Be ready to share it at the start of the next lesson."], duration: "5 min" },
    ],
    vocabulary: getDefaultVocab(p.topic),
    assessment: "Mark written response using content (ideas, structure) and language (vocabulary, grammar) criteria. Award up to 10 marks total.",
    homework: "This IS the homework assignment. Due: next lesson.",
    flashcards: [], rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: null, certificateText: null, letterBody: null,
  };
}

function generateAssessment(p: GenerateParams) {
  return {
    title: `Assessment: ${p.topic}`,
    objectives: [
      `Assess student mastery of ${p.topic}.`,
      `Evaluate reading, writing, vocabulary and comprehension skills.`,
      `Identify areas for further instruction or extension.`,
    ],
    teacherNotes: `${p.curriculum} formal assessment for ${p.grade}. Duration: ${p.lessonDuration ?? "60 minutes"}. Ensure all students have the required materials. Maintain formal exam conditions. Mark using the provided rubric.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [
      { title: "Section A: Comprehension (20 marks)", description: "Read a passage and answer questions.", instructions: [`Read the passage about ${p.topic} carefully.`, "Answer questions 1–5 in full sentences.", "Answer questions 6–8 using information from the text only."], duration: "20 min" },
      { title: "Section B: Language Use (20 marks)", description: "Demonstrate language knowledge.", instructions: ["Complete the grammar exercises as instructed.", "Match vocabulary words to their definitions.", "Fill in the blanks using the correct word form."], duration: "20 min" },
      { title: "Section C: Writing Task (20 marks)", description: "Write a structured essay or response.", instructions: [`Write a structured response of 150–200 words about ${p.topic}.`, "Use the planning box to organise your ideas first.", "Focus on: content, organisation, vocabulary and grammar."], duration: "20 min" },
    ],
    vocabulary: getDefaultVocab(p.topic),
    assessment: `Total: 60 marks. Section A: 20 marks. Section B: 20 marks. Section C: 20 marks (content 8, structure 6, language 6). Record marks in the class register. Return with detailed written feedback.`,
    homework: "Review any errors in your marked assessment. Rewrite incorrect sentences from Sections A and B.",
    flashcards: [], rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: null, certificateText: null, letterBody: null,
  };
}

function generateRubric(p: GenerateParams) {
  const rubricCriteria = [
    { criterion: "Content & Ideas", weight: 30, excellent: "Demonstrates thorough, accurate understanding. Ideas are original, insightful and well-developed.", good: "Shows solid understanding with mostly accurate content. Ideas are relevant and adequately developed.", satisfactory: "Shows basic understanding. Some ideas are underdeveloped or partially accurate.", needsImprovement: "Limited understanding evident. Ideas are vague, inaccurate or missing." },
    { criterion: "Organisation & Structure", weight: 25, excellent: "Writing is logically structured with a clear introduction, body and conclusion. Ideas flow seamlessly.", good: "Clear structure with logical sequence. Transitions mostly effective.", satisfactory: "Some structure evident but organisation is inconsistent. Transitions may be weak.", needsImprovement: "Little to no clear structure. Ideas are disorganised or difficult to follow." },
    { criterion: "Vocabulary & Language", weight: 25, excellent: "Wide range of appropriate vocabulary used accurately. Language is precise and varied.", good: "Good range of vocabulary. Mostly accurate with minor errors that do not affect meaning.", satisfactory: "Basic vocabulary used. Some errors affect clarity. Limited range.", needsImprovement: "Very limited vocabulary. Frequent errors significantly affect understanding." },
    { criterion: "Grammar & Mechanics", weight: 20, excellent: "Virtually no grammatical or spelling errors. Punctuation used correctly throughout.", good: "Minor grammatical or spelling errors that do not affect meaning.", satisfactory: "Some grammatical and spelling errors that occasionally affect meaning.", needsImprovement: "Frequent errors in grammar and spelling that significantly affect meaning." },
  ];
  return {
    title: `Assessment Rubric: ${p.topic}`,
    objectives: [`Provide clear criteria for assessing ${p.topic} work.`, "Ensure fair, consistent and transparent marking."],
    teacherNotes: `${p.curriculum} rubric for ${p.grade}. Share with students BEFORE the task so they understand expectations. Use alongside the assessment to ensure consistency.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [],
    vocabulary: [],
    assessment: "Use each criterion row to score the student's work. Total score is out of 100. Convert to a percentage or letter grade as per school policy.",
    homework: "N/A — this is a marking rubric.",
    flashcards: [], reportComments: [], posterSections: [],
    rubricCriteria,
    gameRules: null, certificateText: null, letterBody: null,
  };
}

function generateReportComments(p: GenerateParams) {
  const n = p.numberOfItems ?? 6;
  const comments = [
    `[Student] has shown excellent progress in ${p.topic} this term. They consistently demonstrate a thorough understanding of key concepts and apply their knowledge with confidence in both written and verbal tasks.`,
    `[Student] is making steady progress in ${p.topic}. With continued effort and practice, they are developing a solid foundation of skills. I encourage them to review vocabulary at home regularly.`,
    `[Student] demonstrates a good understanding of ${p.topic} and participates actively in class discussions. Their written work shows creativity and an ability to express ideas clearly.`,
    `[Student] has worked diligently this term and has shown improvement in ${p.topic}. They would benefit from additional reading to broaden their vocabulary and deepen their understanding.`,
    `[Student] is a motivated and engaged learner who consistently gives their best effort in ${p.topic}. They set a positive example for their peers and take pride in the quality of their work.`,
    `[Student] has shown growth in their understanding of ${p.topic}, particularly in structured writing tasks. I encourage them to practise speaking activities at home to build further confidence.`,
    `[Student] approaches ${p.topic} with enthusiasm and a positive attitude. They are developing the skills to express their ideas with increasing accuracy and detail.`,
    `[Student] finds some aspects of ${p.topic} challenging but demonstrates resilience and a willingness to improve. Targeted support and consistent practice will help them reach their full potential.`,
    `[Student] has made commendable progress in ${p.topic} this term. They show a genuine interest in the subject and frequently ask thoughtful questions that enrich class discussions.`,
    `[Student] consistently produces high-quality work in ${p.topic} and demonstrates a strong command of vocabulary and language structures. They are a pleasure to teach.`,
  ].slice(0, n);

  return {
    title: `Report Comments: ${p.topic}`,
    objectives: [`Generate professional, ready-to-use report comments for ${p.topic}.`],
    teacherNotes: `${p.curriculum} report comments for ${p.grade}. Replace [Student] with the student's name. Adapt comments to reflect individual progress and specific achievements.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [],
    vocabulary: [],
    assessment: "N/A — these are report comments.",
    homework: "N/A",
    flashcards: [], rubricCriteria: [], posterSections: [],
    reportComments: comments,
    gameRules: null, certificateText: null, letterBody: null,
  };
}

function generateParentLetter(p: GenerateParams) {
  const date = new Date().toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" });
  const body = `Dear Parent/Guardian,\n\nI hope this letter finds you well. I am writing to you regarding your child's progress in ${p.topic} (${p.curriculum} — ${p.grade}).\n\nOver the past term, we have been focusing on ${p.topic} in class. Our learning objectives have included developing key vocabulary, comprehension skills and the ability to express ideas clearly in both spoken and written English.\n\nYour child has been making progress and I would like to share some ways in which you can support their learning at home:\n\n1. Encourage your child to read for 15–20 minutes each day, ideally texts related to ${p.topic}.\n2. Practise vocabulary words from the attached word list together.\n3. Ask your child to tell you something they learned in class that week.\n4. Provide a quiet, distraction-free space for homework and study.\n\nIf you have any questions about your child's progress or would like to discuss their development further, please do not hesitate to contact me. I am happy to arrange a meeting at a mutually convenient time.\n\nThank you for your continued support. Together, we can ensure that your child reaches their full potential.\n\nWarm regards,\n\n[Teacher Name]\n${p.grade} Educator\nDate: ${date}`;

  return {
    title: `Parent Letter: ${p.topic}`,
    objectives: [`Communicate student progress in ${p.topic} to parents/guardians.`, "Provide practical tips for home support."],
    teacherNotes: `${p.curriculum} parent communication for ${p.grade}. Replace [Teacher Name] with your name. Print on school letterhead where possible.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [],
    vocabulary: [],
    assessment: "N/A — this is a parent letter.",
    homework: "N/A",
    flashcards: [], rubricCriteria: [], reportComments: [], posterSections: [],
    gameRules: null, certificateText: null,
    letterBody: body,
  };
}

function generateClassroomPoster(p: GenerateParams) {
  const posterSections = [
    { heading: `What is ${p.topic}?`, content: `${p.topic} is a key concept in ${p.curriculum} for ${p.grade} students. Understanding it helps you communicate clearly and express your ideas with confidence.` },
    { heading: "Key Vocabulary", content: "comprehend — analyse — context — evaluate — infer — elaborate — justify — synthesise — interpret — significant" },
    { heading: "Remember!", content: "Read widely. Write regularly. Ask questions. Make connections between what you learn and the world around you." },
    { heading: "Top Tips", content: "1. Use context clues to find the meaning of new words.\n2. Always proofread your writing before submitting.\n3. Practise speaking as well as writing.\n4. Ask for help when you are unsure." },
    { heading: "Did You Know?", content: `Learners who read for just 20 minutes per day are exposed to over 1.8 million words per year. Reading is the best way to improve your vocabulary and understanding of ${p.topic}.` },
  ];

  return {
    title: `Classroom Poster: ${p.topic}`,
    objectives: [`Create a visual reference for ${p.topic} to display in the classroom.`],
    teacherNotes: `${p.curriculum} classroom display for ${p.grade}. Print in A3 or A2 for best impact. Laminate if possible. Place at eye level for students.${p.specialInstructions ? ` ${p.specialInstructions}.` : ""}`,
    activities: [],
    vocabulary: getDefaultVocab(p.topic),
    assessment: "N/A — this is a classroom display poster.",
    homework: "N/A",
    flashcards: [], rubricCriteria: [], reportComments: [],
    posterSections,
    gameRules: null, certificateText: null, letterBody: null,
  };
}

router.post("/generate", async (req, res) => {
  const parseResult = GenerateResourceBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body. Please fill in all required fields." });
    return;
  }

  const p = parseResult.data;

  let content;
  switch (p.resourceType) {
    case "Worksheet": content = generateWorksheet(p); break;
    case "Lesson Plan": content = generateLessonPlan(p); break;
    case "Quiz": content = generateQuiz(p); break;
    case "Reading Passage": content = generateReadingPassage(p); break;
    case "Vocabulary List": content = generateVocabularyList(p); break;
    case "Flashcards": content = generateFlashcards(p); break;
    case "Certificate": content = generateCertificate(p); break;
    case "Classroom Game": content = generateClassroomGame(p); break;
    case "Homework Assignment": content = generateHomework(p); break;
    case "Assessment": content = generateAssessment(p); break;
    case "Rubric": content = generateRubric(p); break;
    case "Report Comments": content = generateReportComments(p); break;
    case "Parent Letter": content = generateParentLetter(p); break;
    case "Classroom Poster": content = generateClassroomPoster(p); break;
    default: content = generateWorksheet(p);
  }

  res.json(content);
});

export default router;
