const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  longDescription: String,
  technologies: [String],
  imageUrl: String,
  projectUrl: String,
  githubUrl: String,
  featured: {
    type: Boolean,
    default: false
  },
  category: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Project', projectSchema);
