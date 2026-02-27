// models/movie.model.js
const mongoose = require('mongoose')

const blogSchema = new mongoose.Schema(
  {
    imageURL: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    
}
)

module.exports = mongoose.model('blogs', blogSchema)
