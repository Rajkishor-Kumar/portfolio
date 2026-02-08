const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  links: [String],
  skills: [String]
});

const workSchema = new mongoose.Schema({
  company: String,
  role: String,
  duration: String,
  description: String
});

const educationSchema = new mongoose.Schema({
  institution: String,
  degree: String,
  year: String
});

const linksSchema = new mongoose.Schema({
  github: String,
  linkedin: String,
  portfolio: String
});

const profileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  education: [educationSchema],
  skills: [String],
  projects: [projectSchema],
  work: [workSchema],
  links: linksSchema
}, {
  timestamps: true
});

// Create indexes for better query performance
profileSchema.index({ 'projects.skills': 1 });
profileSchema.index({ skills: 1 });
profileSchema.index({ name: 'text', email: 'text', 'projects.description': 'text' });

module.exports = mongoose.model('Profile', profileSchema);