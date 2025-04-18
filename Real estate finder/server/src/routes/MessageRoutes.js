const routes = require('express').Router();
const messageController = require("../controllers/MessageController");

routes.post("/send", messageController.sendMessage);
routes.get("/agent/:agentId", messageController.getMessagesForAgent);
routes.get("/user/:userId", messageController.getMessagesForUser);
routes.put("/read/:messageId", messageController.markMessageAsRead);

module.exports = routes; 