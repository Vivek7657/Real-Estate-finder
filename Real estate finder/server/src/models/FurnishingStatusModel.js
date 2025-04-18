const mongoose= require("mongoose")
const Schema = mongoose.Schema

const FurnishingStatusSchema = new Schema({
    name:{
        type: String,
        required: true,
        enum:["Furnished","Semi-Furnished","Unfurnished"]
    },
},{
    timestamps:true
})

module.exports = mongoose.model("FurnishingStatus",FurnishingStatusSchema)