exports.seed = async function(knex) {
  // Clear existing data
  await knex('questions_options').del();
  await knex('options').del();
  await knex('questions').del();

  // Sample questions
  const questions = [
    {
      question: "What is the capital of France?",
      correctAnswer: 0,
      options: ["Paris", "London", "Berlin", "Madrid"]
    },
    {
      question: "Which planet is known as the Red Planet?",
      correctAnswer: 1,
      options: ["Venus", "Mars", "Jupiter", "Saturn"]
    },
    {
      question: "What is 15 + 27?",
      correctAnswer: 2,
      options: ["40", "41", "42", "43"]
    },
    {
      question: "Who painted the Mona Lisa?",
      correctAnswer: 0,
      options: ["Leonardo da Vinci", "Pablo Picasso", "Vincent van Gogh", "Michelangelo"]
    },
    {
      question: "What is the largest ocean on Earth?",
      correctAnswer: 3,
      options: ["Atlantic", "Indian", "Arctic", "Pacific"]
    },
    {
      question: "In which year did World War II end?",
      correctAnswer: 1,
      options: ["1944", "1945", "1946", "1947"]
    },
    {
      question: "What is the chemical symbol for gold?",
      correctAnswer: 2,
      options: ["Go", "Gd", "Au", "Ag"]
    },
    {
      question: "Which programming language is known for web development?",
      correctAnswer: 0,
      options: ["JavaScript", "C++", "Python", "Java"]
    },
    {
      question: "What is the square root of 64?",
      correctAnswer: 1,
      options: ["6", "8", "10", "12"]
    },
    {
      question: "Which country is famous for the Great Wall?",
      correctAnswer: 3,
      options: ["Japan", "Korea", "Mongolia", "China"]
    }
  ];

  // Insert questions and their options
  for (const questionData of questions) {
    // Insert question
    const [questionId] = await knex('questions').insert({
      question: questionData.question,
      correctAnswer: questionData.correctAnswer
    });

    // Insert options
    for (let i = 0; i < questionData.options.length; i++) {
      const [optionId] = await knex('options').insert({
        option: questionData.options[i]
      });

      // Link question and option
      await knex('questions_options').insert({
        question_id: questionId,
        option_id: optionId,
        option_index: i
      });
    }
  }

  console.log('Seeded database with', questions.length, 'questions');
};