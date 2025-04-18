const propertyModel = require("../models/PropertyModel")
const multer = require("multer")
const path = require("path")
const cloudinatryUtil = require("../utils/CloudinaryUtil")



// file uploading 
//  this code defines where to upload and what to upload
const storage = multer.diskStorage({ //diskStorage will store file in upload folder in backend( folder will bw created automatically)
    // destination: "../uploads",
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    }
})


//this is multer object to upload file
const upload = multer({
    storage: storage,

}).single("image")    //single,many,array file upload  "image" is the key


const addProperty = async (req, res) => {

    try {
        const savedProperty = await propertyModel.create(req.body)
        res.status(201).json({
            message: "property added successfully..",
            data: savedProperty
        })


    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }

}
const getProperties = async (req, res) => {

    try {
        const properties = await propertyModel.find().populate("userId")
            .populate("categoryId")
            .populate("areaId")
            .populate("cityId")
            .populate("stateId")

        res.status(201).json({
            message: "all properties",
            data: properties
        })


    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

// const addPropertyWithFile = async (req, res) => {

//     upload(req,res,(err)=>{
//         if(err){
//             res.status(500).json({
//                 message:err.message,
//             })
//         }
//         else{


//             console.log(req.body)
//             res.status(200).json({
//                 message:"file uploaded successfully",
//                 data:req.file
//             })
//         }
//     })

// }
const addPropertyWithFile = async (req, res) => {

    upload(req, res, async (err) => {
        if (err) {
            res.status(500).json({
                message: err.message,
            })
        }
        else {
            // store file URL in database
            const cloudinaryResponse = await cloudinatryUtil.uploadFileToCloudinary(req.file)
            console.log(cloudinaryResponse)
            console.log(req.body)

            //store data in database
            req.body.imageURL = cloudinaryResponse.secure_url
            const savedProperty = await propertyModel.create(req.body)

            console.log(req.body)
            res.status(200).json({
                message: "property added successfully",
                data: savedProperty
            })
        }
    })

}

const getPropertiesByUserId = async (req, res) => {


    try {
        const properties = await propertyModel.find({ userId: req.params.userId }).populate("userId")
            .populate("categoryId")
            .populate("areaId")
            .populate("cityId")
            .populate("stateId")

        res.status(201).json({
            message: "all properties",
            data: properties
        })


    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }

}
const updateProperty = async (req, res) => {

    try {

        const updatedProperties = await propertyModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.status(200).json({
            message: "property updated successfully",
            data: updatedProperties
        })

    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }

}
const getPropertyById = async (req, res) => {

    try{

        const properties= await propertyModel.findById(req.params.id)
        if(!properties){
            res.status(404).json({
                message:"No properties found !!"
            })
        }else{
            res.status(200).json({
                message: "property found successfully",
                data: properties
            })
        }

    }catch(err){
        res.status(500).json({
            message: err.message
        })
    }

}

const getPropertiesByType = async (req, res) => {
    try {
        const { type } = req.params;
        const properties = await propertyModel.find({ propertyType: type })
            .populate("userId")
            .populate("categoryId")
            .populate("areaId")
            .populate("cityId")
            .populate("stateId")

        res.status(200).json({
            message: `Properties for ${type} retrieved successfully`,
            data: properties
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

const getPropertiesByUserIdAndType = async (req, res) => {
    try {
        const { userId, type } = req.params;
        const properties = await propertyModel.find({ 
            userId,
            propertyType: type 
        })
            .populate("userId")
            .populate("categoryId")
            .populate("areaId")
            .populate("cityId")
            .populate("stateId")

        res.status(200).json({
            message: `Properties for ${type} retrieved successfully`,
            data: properties
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

const deleteProperty = async (req, res) => {
    try {
        const property = await propertyModel.findByIdAndDelete(req.params.id);
        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            });
        }
        res.status(200).json({
            message: "Property deleted successfully"
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

module.exports = { 
    addProperty, 
    getProperties, 
    addPropertyWithFile, 
    getPropertiesByUserId, 
    updateProperty,
    getPropertyById,
    getPropertiesByType,
    getPropertiesByUserIdAndType,
    deleteProperty
};