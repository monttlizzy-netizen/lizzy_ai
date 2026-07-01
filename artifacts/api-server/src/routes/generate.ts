import { Router } from "express";
import { GenerateResourceBody } from "@workspace/api-zod";

const router = Router();

const vocabularyByTopic: Record<string, Array<{ word: string; definition: string; example: string }>> = {
  default: [
    { word: "comprehend", definition: "To understand something fully", example: "Students must comprehend the main idea before answering questions." },
    { word: "analyse", definition: "To examine something in detail", example: "We will analyse the poem's structure and language." },
    { word: "context", definition: "The circumstances or background of a situation", example: "Read the sentence in context to find the meaning." },
    { word: "evaluate", definition: "To judge or assess the value of something", example: "Evaluate the author's use of descriptive language." },
    { word: "infer", definition: "To conclude from evidence rather than explicit statements", example: "What can you infer about the character from their actions?" },
  ],
};

function getVocab(topic: string) {
  const key = Object.keys(vocabularyByTopic).find((k) => topic.toLowerCase().includes(k));
  return vocabularyByTopic[key ?? "default"];
}

function generateContent(data: {
  resourceType: string;
  curriculum: string;
  grade: string;
  studentAge?: string;
  englishLevel?: string;
  topic: string;
  lessonDuration?: string;
  specialInstructions?: string;
}) {
  const { resourceType, curriculum, grade, topic, englishLevel, lessonDuration, specialInstructions } = data;
  const level = englishLevel ?? "Intermediate";
  const duration = lessonDuration ?? "60 minutes";

  const baseTitle = `${resourceType}: ${topic}`;

  const objectives = [
    `Students will be able to identify and explain key concepts related to ${topic}.`,
    `Students will demonstrate understanding of ${topic} through structured activities.`,
    `Students will practise ${level.toLowerCase()}-level English skills in the context of ${topic}.`,
    `Students will develop critical thinking skills through analysis of ${topic}.`,
  ];

  const teacherNotes = `This ${resourceType.toLowerCase()} is designed for ${grade} students following the ${curriculum} curriculum. ` +
    `It targets ${level} English proficiency and should take approximately ${duration} to complete. ` +
    `Ensure students have access to the necessary materials before beginning. ` +
    (specialInstructions ? `Additional instructions from the teacher: ${specialInstructions}. ` : "") +
    `Differentiation: Provide sentence starters for lower-ability students and extension questions for higher-ability students. ` +
    `Monitor group work closely and provide feedback during activities.`;

  let activities = [];

  if (resourceType === "Worksheet") {
    activities = [
      {
        title: "Warm-Up: Prior Knowledge",
        description: `Activate prior knowledge about ${topic} through guided questions.`,
        instructions: [
          `Write three things you already know about ${topic} in the box below.`,
          "Share your ideas with a partner.",
          "As a class, discuss what you know and what you would like to learn.",
        ],
        duration: "10 minutes",
      },
      {
        title: "Reading Comprehension",
        description: `Read the provided passage about ${topic} and answer the questions.`,
        instructions: [
          `Read the passage about ${topic} carefully.`,
          "Underline any words you do not understand.",
          "Answer the comprehension questions in full sentences.",
          "Check your answers with a partner.",
        ],
        duration: "20 minutes",
      },
      {
        title: "Language Focus",
        description: "Practise key vocabulary and language structures from the passage.",
        instructions: [
          "Match the vocabulary words in Column A with their definitions in Column B.",
          "Complete the gap-fill sentences using the correct word form.",
          "Write your own sentences using three of the vocabulary words.",
        ],
        duration: "15 minutes",
      },
      {
        title: "Writing Task",
        description: `Write a short paragraph or response related to ${topic}.`,
        instructions: [
          `Use the sentence starters provided to help you structure your writing about ${topic}.`,
          "Include at least three vocabulary words from this lesson.",
          "Proofread your work for spelling and grammar errors.",
        ],
        duration: "15 minutes",
      },
    ];
  } else if (resourceType === "Lesson Plan") {
    activities = [
      {
        title: "Introduction and Objectives (Whole Class)",
        description: "Orient students to the lesson goals and activate prior knowledge.",
        instructions: [
          `Welcome students and introduce the topic: ${topic}.`,
          "Write the lesson objectives on the board and read them aloud.",
          "Ask students: What do you already know about this topic? (Think-Pair-Share)",
          "Clarify any misconceptions and set expectations for the lesson.",
        ],
        duration: "10 minutes",
      },
      {
        title: "Direct Instruction",
        description: `Introduce core concepts related to ${topic} using clear explanations and examples.`,
        instructions: [
          `Present the key content about ${topic} using your chosen method (board notes, slides, etc.).`,
          "Use visual aids and real-world examples to support understanding.",
          "Check for understanding with targeted questions throughout.",
          "Model any language structures or skills students will practise.",
        ],
        duration: "15 minutes",
      },
      {
        title: "Guided Practice",
        description: "Students practise new skills with teacher support.",
        instructions: [
          "Distribute the activity worksheet and guide students through the first task together.",
          "Monitor and provide corrective feedback as students work.",
          "Encourage peer discussion and collaboration.",
          "Address common errors with the whole class as needed.",
        ],
        duration: "20 minutes",
      },
      {
        title: "Independent Practice",
        description: "Students apply their learning independently.",
        instructions: [
          "Students complete the independent task individually.",
          "Teacher circulates and provides targeted support.",
          "Early finishers attempt the extension activity.",
        ],
        duration: "10 minutes",
      },
      {
        title: "Closure and Review",
        description: "Consolidate learning and preview the next lesson.",
        instructions: [
          "Review the lesson objectives: were they met?",
          "Ask students to share one thing they learned today (Exit Ticket).",
          "Preview homework and the next lesson topic.",
        ],
        duration: "5 minutes",
      },
    ];
  } else if (resourceType === "Quiz") {
    activities = [
      {
        title: "Section A: Multiple Choice",
        description: `Test knowledge of ${topic} through multiple choice questions.`,
        instructions: [
          `Circle the correct answer for each question about ${topic}.`,
          "Each question is worth 1 mark.",
          "Work independently and in silence.",
        ],
        duration: "10 minutes",
      },
      {
        title: "Section B: True or False",
        description: "Assess understanding of key facts and concepts.",
        instructions: [
          `Read each statement about ${topic} carefully.`,
          "Write TRUE or FALSE next to each statement.",
          "If the statement is FALSE, rewrite it correctly in the space provided.",
        ],
        duration: "10 minutes",
      },
      {
        title: "Section C: Short Answer",
        description: "Demonstrate understanding through written responses.",
        instructions: [
          `Answer each question about ${topic} in one or two sentences.`,
          "Use key vocabulary from the lesson in your answers.",
          "Each question is worth 2 marks.",
        ],
        duration: "15 minutes",
      },
      {
        title: "Section D: Extended Response",
        description: "Write a structured paragraph demonstrating deep understanding.",
        instructions: [
          `Write a well-structured paragraph about ${topic}.`,
          "Your paragraph should include: a topic sentence, supporting details, and a conclusion.",
          "Use at least three vocabulary words from the lesson.",
        ],
        duration: "15 minutes",
      },
    ];
  } else if (resourceType === "Reading Passage") {
    activities = [
      {
        title: "Pre-Reading: Prediction",
        description: "Engage prior knowledge before reading.",
        instructions: [
          `Look at the title and any images. What do you think this passage will be about?`,
          "Write two questions you hope the passage will answer.",
          "Share your predictions with a partner.",
        ],
        duration: "5 minutes",
      },
      {
        title: "First Reading: Global Understanding",
        description: "Read for overall meaning and main ideas.",
        instructions: [
          `Read the passage about ${topic} once without stopping.`,
          "Do not look up unknown words yet — focus on the overall meaning.",
          "After reading, write one sentence summarising the main idea.",
        ],
        duration: "10 minutes",
      },
      {
        title: "Second Reading: Detailed Comprehension",
        description: "Read carefully and answer comprehension questions.",
        instructions: [
          "Read the passage again more carefully.",
          "Underline key information and circle unfamiliar vocabulary.",
          "Answer the comprehension questions in full sentences.",
          "Compare your answers with a partner.",
        ],
        duration: "20 minutes",
      },
      {
        title: "Post-Reading: Critical Response",
        description: "Respond critically and personally to the text.",
        instructions: [
          "Discuss: What is the author's purpose? Who is the intended audience?",
          `Write a short personal response: What did you find most interesting about ${topic}? Why?`,
          "Extension: Research one fact about this topic and share with the class.",
        ],
        duration: "15 minutes",
      },
    ];
  } else {
    activities = [
      {
        title: "Vocabulary Introduction",
        description: `Introduce and explore key vocabulary related to ${topic}.`,
        instructions: [
          `Preview all vocabulary words on the list for the topic: ${topic}.`,
          "Try to match each word with its definition before checking.",
          "Highlight words you already know in one colour and new words in another.",
        ],
        duration: "10 minutes",
      },
      {
        title: "Definition and Context Practice",
        description: "Understand words in context.",
        instructions: [
          "Read each definition carefully.",
          "For each word, identify what part of speech it is (noun, verb, adjective, etc.).",
          "Find the example sentence and identify how the word is used in context.",
        ],
        duration: "15 minutes",
      },
      {
        title: "Word Application Activities",
        description: "Use vocabulary words in speaking and writing.",
        instructions: [
          "Choose 5 words and write an original sentence for each.",
          "With a partner, quiz each other on definitions without looking at the list.",
          "Create a word map for your three most interesting words.",
        ],
        duration: "20 minutes",
      },
      {
        title: "Vocabulary Review Game",
        description: "Consolidate learning through an interactive game.",
        instructions: [
          "In groups, play 'Define It' — one student reads a definition, others guess the word.",
          "Award a point for each correct answer. The group with the most points wins.",
          "As a class, review any words that caused difficulty.",
        ],
        duration: "15 minutes",
      },
    ];
  }

  const vocabulary = getVocab(topic);

  const assessment = `Formative assessment: Observe student participation during all activities and provide verbal feedback. ` +
    `Summative assessment: Collect and mark the written task using a rubric that assesses content knowledge, language accuracy, and expression. ` +
    `Use the results to identify students who need additional support or extension opportunities.`;

  const homework = `Students should complete any unfinished classwork at home. ` +
    `Additionally, students should: (1) Review the vocabulary list and practise definitions, ` +
    `(2) Write a short paragraph (5–8 sentences) about ${topic} using at least four vocabulary words, ` +
    `(3) Read an article or chapter related to ${topic} and bring one interesting fact to share next lesson.`;

  return {
    title: baseTitle,
    objectives,
    teacherNotes,
    activities,
    vocabulary,
    assessment,
    homework,
  };
}

router.post("/generate", async (req, res) => {
  const parseResult = GenerateResourceBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body. Please fill in all required fields." });
    return;
  }

  const content = generateContent(parseResult.data);
  res.json(content);
});

export default router;
