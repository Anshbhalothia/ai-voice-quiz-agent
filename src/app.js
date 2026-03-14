const express = require('express');
const cors = require('cors');

const quizRoutes = require('./routes');
const vapiRoutes = require('./vapiRoutes');



const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text());

app.use('/quiz', quizRoutes);
app.use('/vapi', vapiRoutes);

module.exports = app;