const express = require('express');
const router = express.Router();

const quizController = require('./controller');

router.get('/question', quizController.getQuestion);
router.post('/answer', quizController.validateAnswer);

module.exports = router;