const quizService = require('./service');

exports.getQuestion = (req, res) => {
    const question = quizService.getRandomQuestion();
    res.json(question);
};

exports.validateAnswer = (req, res) => {

    const { index, answer } = req.body;
    console.log(index,answer);

    const result = quizService.checkAnswer(index, answer);

    res.json(result);
};