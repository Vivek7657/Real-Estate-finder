const routes = require('express').Router();
const adminController = require("../controllers/AdminController");

routes.post("/addadmin", adminController.addAdmin);
routes.post("/login", adminController.loginAdmin);

module.exports = routes; 