const routes = require("express").Router()

const FurnishingController = require("../controllers/FurnishingStatusController")

routes.get("/getFurnishingStatus",FurnishingController.getfurnishingStatus)
routes.post("/addFurnishingStatus",FurnishingController.addFurnishingStatus)

module.exports=routes