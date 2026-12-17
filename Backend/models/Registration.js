// models/Registration.js
import mongoose from 'mongoose';

const RegistrationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  courses: { type: [String], default: [] },
  note: { type: String },
  date: { type: Date, default: Date.now }
});

export default mongoose.model('Registration', RegistrationSchema);
