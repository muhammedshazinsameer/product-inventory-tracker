require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();


app.use(express.json());


const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;


mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err.message);
  });


app.get('/', (req, res) => {
  res.send('Inventory Backend is running...');
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
