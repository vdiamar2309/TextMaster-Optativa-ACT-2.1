const express = require('express');
const morgan = requiere('morgan');

const app = express();

const PORT = process.env.PORT || 3000;

app.use(morgan('combined'));
