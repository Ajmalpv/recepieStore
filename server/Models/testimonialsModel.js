const mongoose = require('mongoose')

const testimonialsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: "Pending"
    }
})

const testimonials = mongoose.model("testimonials", testimonialsSchema)
module.exports = testimonials