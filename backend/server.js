import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import farmerRoutes from './routes/farmer.js';
import buyerRoutes from './routes/buyer.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/farmer', farmerRoutes);
app.use('/api/buyer', buyerRoutes);

// Simulation Route (Demo Mode)
app.post('/api/simulation/trigger', (req, res) => {
  // Mock triggering oversupply event
  res.json({ message: 'Simulation triggered: Oversupply Event. Truck rerouting initiated.' });
});

// Mock AI endpoint
app.post('/api/ai/grade', (req, res) => {
  const qualities = ['Premium', 'Standard', 'Substandard'];
  res.json({ 
    quality: qualities[Math.floor(Math.random() * qualities.length)],
    confidence: (Math.random() * (99 - 85) + 85).toFixed(2),
    estimatedValue: Math.floor(Math.random() * (500 - 100) + 100)
  });
});

app.post('/api/ai/predict', (req, res) => {
  res.json({
    predictedPrice: Math.floor(Math.random() * (300 - 150) + 150),
    trend: Math.random() > 0.5 ? 'Up' : 'Down',
    bestMarket: 'Market ' + String.fromCharCode(65 + Math.floor(Math.random() * 5))
  });
});

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/orangechain')
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    // Continue running server even if DB fails, for demo mock purposes
    app.listen(PORT, () => console.log(`Server running on port ${PORT} (fallback mode without DB)`));
  });
