const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const savedPropertySchema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "users",
            required: true,
        },
        propertyId: {
            type: Schema.Types.ObjectId,
            ref: "Property",
            required: true,
        }
    },
    {
        timestamps: true,
    }
);

// Add a compound index to ensure a user can't save the same property twice
savedPropertySchema.index({ userId: 1, propertyId: 1 }, { unique: true });

module.exports = mongoose.model("SavedProperty", savedPropertySchema); 