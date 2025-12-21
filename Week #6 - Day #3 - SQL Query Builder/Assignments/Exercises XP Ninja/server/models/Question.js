const db = require('../config/database');

class Question {
  static async getRandomQuestion() {
    try {
      // Get a random question
      const question = await db('questions')
        .orderByRaw('RANDOM()')
        .first();

      if (!question) {
        return null;
      }

      // Get options for this question
      const options = await db('questions_options')
        .join('options', 'questions_options.option_id', 'options.id')
        .where('questions_options.question_id', question.id)
        .orderBy('questions_options.option_index')
        .select('options.option', 'questions_options.option_index');

      return {
        id: question.id,
        question: question.question,
        options: options.map(opt => opt.option),
        correctAnswer: question.correctAnswer
      };
    } catch (error) {
      throw error;
    }
  }

  static async getAllQuestions() {
    try {
      const questions = await db('questions').select('*');
      
      const questionsWithOptions = await Promise.all(
        questions.map(async (question) => {
          const options = await db('questions_options')
            .join('options', 'questions_options.option_id', 'options.id')
            .where('questions_options.question_id', question.id)
            .orderBy('questions_options.option_index')
            .select('options.option', 'questions_options.option_index');

          return {
            id: question.id,
            question: question.question,
            options: options.map(opt => opt.option),
            correctAnswer: question.correctAnswer
          };
        })
      );

      return questionsWithOptions;
    } catch (error) {
      throw error;
    }
  }

  static async getQuestionById(id) {
    try {
      const question = await db('questions').where({ id }).first();

      if (!question) {
        return null;
      }

      const options = await db('questions_options')
        .join('options', 'questions_options.option_id', 'options.id')
        .where('questions_options.question_id', question.id)
        .orderBy('questions_options.option_index')
        .select('options.option', 'questions_options.option_index');

      return {
        id: question.id,
        question: question.question,
        options: options.map(opt => opt.option),
        correctAnswer: question.correctAnswer
      };
    } catch (error) {
      throw error;
    }
  }

  static async checkAnswer(questionId, userAnswer) {
    try {
      const question = await db('questions').where({ id: questionId }).first();
      
      if (!question) {
        return { error: 'Question not found' };
      }

      const isCorrect = question.correctAnswer === userAnswer;
      
      return {
        correct: isCorrect,
        correctAnswer: question.correctAnswer,
        userAnswer: userAnswer
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Question;