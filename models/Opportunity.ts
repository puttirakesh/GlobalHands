// models/Opportunity.ts
import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  ngoName: { type: String, required: true },
  description: { type: String, required: true },
  skills: [{ type: String, required: true }],
  time: { type: String, required: true }, // e.g., "Micro-Volunteering", "1-2 Weeks"
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
});

const Opportunity = mongoose.models.Opportunity || mongoose.model('Opportunity', opportunitySchema);
export default Opportunity;