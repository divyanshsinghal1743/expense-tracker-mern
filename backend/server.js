require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

app.use(cors());
app.use(express.json());

// Logging middleware: prints every request in the terminal
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

app.use('/api/expenses', require('./routes/expenses'));
app.use('/api/files', require('./routes/files'));

// If no route matches
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Error-handling middleware
app.use((err, req, res, next) => {
  console.error(err.message);
  const bad = err.name === 'ValidationError' || err.name === 'CastError';
  res.status(bad ? 400 : 500).json({ message: err.message });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT || 5000, () =>
      console.log('Server running on port ' + (process.env.PORT || 5000)));
  })
  .catch((e) => console.error('DB connection failed:', e.message));