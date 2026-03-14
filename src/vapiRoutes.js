const express = require("express");
const router = express.Router();

const quizService = require("./service");

router.post("/question", (req, res) => {

    const question = quizService.getRandomQuestion();

    res.json({
        question: question.question,
        options: question.options,
        questionIndex: question.questionIndex
    });

});

router.post("/answer", (req, res) => {
    console.log("Headers:", req.headers);
    console.log("Body parsed:", req.body);
    console.log("Raw body:", req);

    const { questionIndex, answer } = req.body;
    console.log(req.body);

    const result = quizService.checkAnswer(questionIndex, answer);

    res.json({
        correct: result.correct,
        correctAnswer: result.correctAnswer
    });

});

module.exports = router;