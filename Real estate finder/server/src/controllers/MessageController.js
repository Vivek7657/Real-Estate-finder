const Message = require("../models/MessageModel");
const User = require("../models/UserModel");

const sendMessage = async (req, res) => {
    try {
        const { receiverId, message } = req.body;
        const senderId = req.body.senderId;

        // Check if receiver is an agent
        const receiver = await User.findById(receiverId).populate('roleId');
        if (!receiver || !receiver.roleId || receiver.roleId.name !== 'agent') {
            return res.status(400).json({
                message: "Messages can only be sent to agents"
            });
        }

        const newMessage = await Message.create({
            senderId,
            receiverId,
            message
        });

        res.status(201).json({
            message: "Message sent successfully",
            data: newMessage
        });
    } catch (err) {
        console.error("Error in sendMessage:", err);
        res.status(500).json({
            message: err.message
        });
    }
};

const getMessagesForAgent = async (req, res) => {
    try {
        const agentId = req.params.agentId;
        
        if (!agentId) {
            return res.status(400).json({
                message: "Agent ID is required"
            });
        }

        // First verify the agent exists
        const agent = await User.findById(agentId);
        if (!agent) {
            return res.status(404).json({
                message: "Agent not found"
            });
        }

        const messages = await Message.find({ receiverId: agentId })
            .populate({
                path: 'senderId',
                select: 'firstName lastName email',
                model: 'users'
            })
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Messages retrieved successfully",
            data: messages
        });
    } catch (err) {
        console.error("Error in getMessagesForAgent:", err);
        res.status(500).json({
            message: err.message
        });
    }
};

const getMessagesForUser = async (req, res) => {
    try {
        const userId = req.params.userId;
        
        if (!userId) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }

        // First verify the user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const messages = await Message.find({ senderId: userId })
            .populate({
                path: 'receiverId',
                select: 'firstName lastName email',
                model: 'users'
            })
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Messages retrieved successfully",
            data: messages
        });
    } catch (err) {
        console.error("Error in getMessagesForUser:", err);
        res.status(500).json({
            message: err.message
        });
    }
};

const markMessageAsRead = async (req, res) => {
    try {
        const messageId = req.params.messageId;
        const message = await Message.findByIdAndUpdate(
            messageId,
            { isRead: true },
            { new: true }
        );

        if (!message) {
            return res.status(404).json({
                message: "Message not found"
            });
        }

        res.status(200).json({
            message: "Message marked as read",
            data: message
        });
    } catch (err) {
        console.error("Error in markMessageAsRead:", err);
        res.status(500).json({
            message: err.message
        });
    }
};

module.exports = {
    sendMessage,
    getMessagesForAgent,
    getMessagesForUser,
    markMessageAsRead
}; 