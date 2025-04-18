const routes = require("express").Router()
const cityController = require('../controllers/CityController')


routes.get("/getcities", cityController.getCities)
routes.post("/addcity", cityController.addCity)
routes.get("/getcitiesbystate/:stateId", cityController.getCitiesByStateId)
module.exports = routes