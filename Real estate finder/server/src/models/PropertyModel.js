const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const propertySchema = new Schema(
    {
        title: {
            type: String,
            unique: true,
            required: true,
        },
        propertyName: {
            type: String,
            unique: true,
            required: true,
        },
        categoryId: {
            type: Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },
        propertyType: {
            type: String,
            enum: ["For Rent", "For Sale"],
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        cityId: {
            type: Schema.Types.ObjectId,
            ref: "City",
            required: true,
        },
        stateId: {
            type: Schema.Types.ObjectId,
            ref: "State",
            required: true,
        },
        zipcode: {
            type: String,
            required: true,
        },
        areaId: {
            type: Schema.Types.ObjectId,
            ref: "Area",
            required: true,
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: "users",
            required: true,
        },
        description: {
            type: String,
        },
        basePrice: {
            type: Number,
            required: true,
        },
        bedrooms: {
            type: Number,
            required: true,
        },
        bathrooms: {
            type: Number,
            required: true,
        },
        furnishingStatus: {
            type: Schema.Types.ObjectId,
            ref: "FurnishingStatus",
            // enum: ["Furnished", "Semi-Furnished", "Unfurnished"],
            required: true,
        },
        yearBuilt: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ["Available", "Sold", "Rented"],
            // required: true,
        },
        imageURL: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Property", propertySchema);
