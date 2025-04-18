const furnishingStatusModel = require("../models/FurnishingStatusModel")

const addFurnishingStatus= async(req,res)=>{

    try{
        const savedFurnishingStatus = await furnishingStatusModel.create(req.body)
        res.status(201).json({
            message: "Furnishing Status added",
            data: savedFurnishingStatus
        })
    }
    catch(err){
        res.status(500).json({
            message: err.message
        })
    }
}

const getfurnishingStatus = async(req,res)=>{
    try{
        const furnishingStatus = await furnishingStatusModel.find()
        res.status(201).json({
            message:"all furnishing status",
            data: furnishingStatus
        })

    }catch(err){
        res.status(500).json({
            message: err.message
        })
    }
}
module.exports={addFurnishingStatus,getfurnishingStatus}
