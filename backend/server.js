const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Connect to database
const dbPool = require('./config/db');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
// (Add your API routes here)



// Port configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
