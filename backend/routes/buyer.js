import express from 'express';
import Produce from '../models/Produce.js';
import Transaction from '../models/Transaction.js';
import { authMiddleware } from './auth.js';

const router = express.Router();

// Get all available produce
router.get('/produce', async (req, res) => {
  try {
    const produce = await Produce.find({ status: 'Available' }).populate('farmerId', ['name', 'trustScore', 'walletAddress']);
    res.json(produce);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Create buy transaction (Escrow)
router.post('/buy/:id', authMiddleware, async (req, res) => {
  if (req.user.role !== 'buyer') return res.status(403).json({ msg: 'Access denied' });

  try {
    const produceId = req.params.id;
    const produce = await Produce.findById(produceId);

    if (!produce) return res.status(404).json({ msg: 'Produce not found' });
    if (produce.status !== 'Available') return res.status(400).json({ msg: 'Produce no longer available' });

    // Mark as in Escrow
    produce.status = 'In Escrow';
    await produce.save();

    const transaction = new Transaction({
      produceId: produce._id,
      buyerId: req.user.id,
      farmerId: produce.farmerId,
      amount: produce.quantity * produce.pricePerKg,
      escrowStatus: 'Pending Deposit'
    });

    await transaction.save();
    res.json(transaction);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Update escrow status (Mocking Blockchain tx update)
router.put('/transaction/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status, txHash } = req.body;
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) return res.status(404).json({ msg: 'Transaction not found' });

    transaction.escrowStatus = status;
    if (txHash) transaction.transactionHash = txHash;

    await transaction.save();
    res.json(transaction);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get buyer's transactions
router.get('/transactions', authMiddleware, async (req, res) => {
  try {
    const transactions = await Transaction.find({ buyerId: req.user.id })
                                          .populate('produceId', ['name', 'quantity'])
                                          .populate('farmerId', ['name', 'trustScore'])
                                          .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

export default router;
