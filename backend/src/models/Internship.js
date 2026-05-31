import mongoose from 'mongoose'

const internshipSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  company:     { type: String, required: true },
  description: { type: String, required: true },
  location:    { type: String, required: true },
  type:        { type: String, enum: ['remote', 'onsite', 'hybrid'], default: 'remote' },
  stipend:     { type: Number, default: 0 },
  duration:    { type: String, required: true },
  skills:      [String],
  deadline:    { type: Date, required: true },
  openings:    { type: Number, default: 1 },
  domain:      { type: String },
  postedBy:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isActive:    { type: Boolean, default: true }
}, { timestamps: true })

export default mongoose.model('Internship', internshipSchema)