require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static frontend files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api/auth', authRoutes);

// fallback: serve index
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// connect to Mongo if USE_FS not set
async function start() {
  if (process.env.USE_FS !== 'true') {
    const MONGO_URI = process.env.MONGO_URI;
    if (!MONGO_URI) {
      console.warn('MONGO_URI missing in .env; falling back to FS mode.');
      process.env.USE_FS = 'true';
    } else {
      try {
        await mongoose.connect(MONGO_URI, { });
        console.log('MongoDB connected');
      } catch (err) {
        console.error('MongoDB connection failed:', err.message);
        console.warn('Falling back to FS mode.');
        process.env.USE_FS = 'true';
      }
    }
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();
