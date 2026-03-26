import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  produceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Produce', required: true },
  buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  escrowStatus: { 
    type: String, 
    enum: ['Pending Deposit', 'Deposited', 'In Transit', 'Delivered', 'Payment Released'], 
    default: 'Pending Deposit' 
  },
  transactionHash: { type: String }, // Blockchain tx hash
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Transaction', transactionSchema);
