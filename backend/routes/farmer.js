import express from 'express';
import Produce from '../models/Produce.js';
import Transaction from '../models/Transaction.js';
import { authMiddleware } from './auth.js';

const router = express.Router();

// Add new produce listing
router.post('/produce', authMiddleware, async (req, res) => {
  if (req.user.role !== 'farmer') return res.status(403).json({ msg: 'Access denied' });

  try {
    const { name, quantity, pricePerKg, location, aiGrade, marketSuggestion } = req.body;
    
    const newProduce = new Produce({
      farmerId: req.user.id,
      name,
      quantity,
      pricePerKg,
      location,
      aiGrade,
      marketSuggestion
    });

    const produce = await newProduce.save();
    res.json(produce);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get all farmer's produce
router.get('/produce', authMiddleware, async (req, res) => {
  try {
    const produce = await Produce.find({ farmerId: req.user.id }).sort({ createdAt: -1 });
    res.json(produce);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get farmer's transactions
router.get('/transactions', authMiddleware, async (req, res) => {
  try {
    const transactions = await Transaction.find({ farmerId: req.user.id })
                                          .populate('produceId', ['name', 'quantity'])
                                          .populate('buyerId', ['name', 'trustScore'])
                                          .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

export default router;
