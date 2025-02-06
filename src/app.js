const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
require("./routers")(app);


app.get('/', (req, res) => {
  res.send('Welcome to GBNX Backend!');
});

module.exports = app;