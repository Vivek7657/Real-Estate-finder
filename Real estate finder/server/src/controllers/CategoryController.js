const categoryModel = require("../models/CategoryModel")

const addCategory = async (req, res) => {

    try {
        const savedCategory = await categoryModel.create(req.body)
        res.status(201).json({
            message: "category added",
            data: savedCategory
        })


    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

const getCategories = async (req, res) => {

    try {
        const categories= await categoryModel.find()
        res.status(201).json({
            message:"all categories",
            data: categories
        })

    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

module.exports={addCategory,getCategories}