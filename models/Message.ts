// models/Message.ts
import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional, if logged in
});

const Message = mongoose.models.Message || mongoose.model('Message', messageSchema);
export default Message;