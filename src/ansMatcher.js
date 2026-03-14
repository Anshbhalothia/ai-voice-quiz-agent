module.exports = (userAnswer, question) => {

    const answer = userAnswer.toLowerCase();

    const correctOption = question.correct_answer.toLowerCase();
    const correctText = question.options[question.correct_answer].toLowerCase();

    if (answer.includes(correctOption)) return true;

    if (answer.includes(correctText)) return true;

    return false;
};