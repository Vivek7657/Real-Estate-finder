const routes= require("express").Router()

const categoryController= require("../controllers/CategoryController")

routes.get("/getcat",categoryController.getCategories)
routes.post("/addcat",categoryController.addCategory)

module.exports=routes 