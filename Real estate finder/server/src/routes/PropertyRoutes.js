const routes = require('express').Router()
const propertyController = require("../controllers/PropertyController")

routes.get("/getprop",propertyController.getProperties)    //will show all properties
routes.get("/getpropbyuserid/:userId",propertyController.getPropertiesByUserId) //will show properties by user id
routes.get("/getpropbytype/:type",propertyController.getPropertiesByType)
routes.get("/getpropbyuserid/:userId/type/:type",propertyController.getPropertiesByUserIdAndType)
routes.post("/addprop",propertyController.addProperty)
routes.post("/addpropwithfile",propertyController.addPropertyWithFile)
routes.put("/updateProp/:id",propertyController.updateProperty)
routes.get("/getpropbyid/:id",propertyController.getPropertyById) //will show properties by property id
routes.delete("/deleteprop/:id", propertyController.deleteProperty) //delete property by id

module.exports=routes 
