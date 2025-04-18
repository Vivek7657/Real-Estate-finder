const SavedProperty = require("../models/SavedPropertyModel");
const propertyModel = require("../models/PropertyModel");

const saveProperty = async (req, res) => {
    try {
        const { propertyId } = req.body;
        const userId = req.body.userId;

        const savedProperty = await SavedProperty.create({
            userId,
            propertyId
        });

        res.status(201).json({
            message: "Property saved successfully",
            data: savedProperty
        });
    } catch (err) {
        if (err.code === 11000) {
            res.status(400).json({
                message: "Property is already saved by this user"
            });
        } else {
            res.status(500).json({
                message: err.message
            });
        }
    }
};

const unsaveProperty = async (req, res) => {
    try {
        const { propertyId } = req.params;
        const userId = req.body.userId;

        const result = await SavedProperty.findOneAndDelete({
            userId,
            propertyId
        });

        if (!result) {
            return res.status(404).json({
                message: "Saved property not found"
            });
        }

        res.status(200).json({
            message: "Property unsaved successfully"
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

const getSavedProperties = async (req, res) => {
    try {
        const userId = req.params.userId;
        
        const savedProperties = await SavedProperty.find({ userId })
            .populate({
                path: 'propertyId',
                populate: [
                    { path: 'userId' },
                    { path: 'categoryId' },
                    { path: 'areaId' },
                    { path: 'cityId' },
                    { path: 'stateId' }
                ]
            });

        res.status(200).json({
            message: "Saved properties retrieved successfully",
            data: savedProperties.map(sp => sp.propertyId)
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

const checkIfPropertyIsSaved = async (req, res) => {
    try {
        const { propertyId } = req.params;
        const userId = req.query.userId;

        const savedProperty = await SavedProperty.findOne({
            userId,
            propertyId
        });

        res.status(200).json({
            isSaved: !!savedProperty
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

module.exports = {
    saveProperty,
    unsaveProperty,
    getSavedProperties,
    checkIfPropertyIsSaved
}; 