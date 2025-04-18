const routes= require('express').Router()

const areaController = require("../controllers/AreaController")

routes.get("/getareas",areaController.getAreas)
routes.post("/addarea",areaController.addArea)
routes.get("/getareasbycity/:cityId",areaController.getAreasByCity)

module.exports=routes