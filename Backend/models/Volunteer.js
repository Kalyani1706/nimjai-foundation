// models/Volunteer.js
import mongoose from 'mongoose';

const VolunteerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  roles: { type: [String], default: [] },
  donationAmount: { type: String },
  note: { type: String },
  date: { type: Date, default: Date.now }
});

export default mongoose.model('Volunteer', VolunteerSchema);
