const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('<h1>Hola Mundo desde CI/CD v2</h1>'));

module.exports = app;
