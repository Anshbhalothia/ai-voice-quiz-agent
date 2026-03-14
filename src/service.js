const questions = require('./questions.json');
const matchAnswer = require('./ansMatcher');

exports.getRandomQuestion = () => {

    const index = Math.floor(Math.random() * questions.length);

    return {
        questionIndex: index,
        question: questions[index].question,
        options: questions[index].options
    };
};

exports.checkAnswer = (index, userAnswer) => {

    const question = questions[index];

    const correct = matchAnswer(userAnswer, question);

    return {
        correct,
        correctAnswer: question.options[question.correct_answer]
    };
};