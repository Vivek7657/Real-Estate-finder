//router
const routes = require("express").Router()
//controller --> userController
const userController = require("../controllers/UserController")
//routes.post("/user",userController.addUser)
routes.post("/user", userController.signup)
routes.post("/user/login", userController.loginUser)
routes.post("/user/forgotpassword", userController.forgotPassword)
routes.post("/user/resetpassword", userController.resetPassword)
routes.get("/user/getallagents", userController.getAllAgents)
routes.get("/users", userController.getAllUsers)
routes.get("/user/:id", userController.getUserById)
routes.delete("/user/:id", userController.deleteUserById)
//get
//post
//delete
//get

module.exports = routes