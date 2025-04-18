const routes = require('express').Router();
const savedPropertyController = require("../controllers/SavedPropertyController");

routes.post("/save", savedPropertyController.saveProperty);
routes.delete("/unsave/:propertyId", savedPropertyController.unsaveProperty);
routes.get("/user/:userId", savedPropertyController.getSavedProperties);
routes.get("/check/:propertyId", savedPropertyController.checkIfPropertyIsSaved);

module.exports = routes; 