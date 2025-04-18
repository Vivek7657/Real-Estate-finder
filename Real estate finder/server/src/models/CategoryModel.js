const mongoose = require("mongoose")
const Schema = mongoose.Schema

const categorySchema = new Schema({

    name: {
        type: String,
        required: true,
        enum: ["Residential", "Commercial"]
    },
    description: {
        type: String
    },
    isActive: {
        type: Boolean
    }
}, {
    timestamps: true
})

module.exports = mongoose.model("Category", categorySchema)
