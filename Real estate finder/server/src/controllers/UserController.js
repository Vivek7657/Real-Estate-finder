//users table.. -->userModel
const userModel = require("../models/UserModel")
const bcrypt = require("bcrypt")
const mailUtil = require("../utils/MailUtil")
const jwt = require("jsonwebtoken")
const secret = "secret"
const propertyModel = require("../models/PropertyModel")

const loginUser = async (req, res) => {
    //req.body email and password: password

    //password -->plain -->db -->encrypted
    //bcrypt  --> plain,enc --> match : true
    const email = req.body.email
    const password = req.body.password
    //select * from users where email =? and password = ?
    //userModel.find({email:email,password:password})
    //email --> object -->abc --{password:hashedPassword}
    //normal passwoed compare -->

    //const foundUserFromEmail = userModel.findOne({email:req.body.email})
    const foundUserFromEmail = await userModel.findOne({ email: email }).populate("roleId")
    console.log(foundUserFromEmail)
    //check if email is exist or not//
    if (foundUserFromEmail != null) {
        //password
        //normal -plain req.bodyy --- databse -->match  --> true | false
        //const isMatch = bcrypt.compareSync(req.body.password,foundUserFromEmail.password)
        const isMatch = bcrypt.compareSync(password, foundUserFromEmail.password)
        //true | false
        if (isMatch == true) {
            res.status(200).json({
                message: "login success",
                data: foundUserFromEmail,
            })
        } else {
            res.status(404).json({
                message: "invalid cred..",
            })
        }
    } else {
        res.status(404).json({
            message: "Email not found..",
        })
    }
}

const signup = async (req, res) => {
    //try catch if else...
    try {
        //password encrupt..
        const salt = bcrypt.genSaltSync(10)
        const hashedPassword = bcrypt.hashSync(req.body.password, salt)
        req.body.password = hashedPassword
        const createdUser = await userModel.create(req.body)

        // Try to send email, but don't let it fail the registration
        try {
            //sending mail
            const mailResponse = await mailUtil(
                req.body.email,
                "Welcome to our platform!",
                `Hello ${req.body.firstName},\n\nWelcome to our platform! We're excited to have you on board.\n\nBest,\nTeam`
            )
            console.log("Email sent successfully:", mailResponse)
        } catch (emailError) {
            // Log the email error but continue with registration
            console.error("Failed to send welcome email:", emailError)
        }

        // Return success response regardless of email status
        res.status(201).json({
            message: "user created..",
            data: createdUser,
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "error",
            data: err,
        })
    }
}

const addUser = async (req, res) => {
    //req.body...
    const savedUser = await userModel.create(req.body)
    res.json({
        message: "User Saved Successfully",
        data: savedUser,
    })
}
const getAllUsers = async (req, res) => {
    const users = await userModel.find().populate("roleId")
    res.json({
        message: "User fetched successfully..",
        data: users,
    })
}

const getUserById = async (req, res) => {
    const foundUser = await userModel.findById(req.params.id)
    res.json({
        message: "user fetched successfully..",
        data: foundUser,
    })
}

const deleteUserById = async (req, res) => {
    const deletedUser = await userModel.findByIdAndDelete(req.params.id)
    res.json({
        message: "user deleted Successfully..",
        data: deletedUser,
    })
}

const forgotPassword = async (req, res) => {

    const email = req.body.email
    const foundUser = await userModel.findOne({ email: email })

    if (foundUser) {

        const token = jwt.sign(foundUser.toObject(), secret)
        console.log(token)
        const url = `http://localhost:5173/resetpassword/${token}`
        const mailContent = `<html><body><h1>Reset Password</h1><p>Click <a href="${url}">here</a> to reset your password.</p></body></html>`

        await mailUtil.sendingMail(foundUser.email, "Reset Password", mailContent)
        res.json({
            message: "Reset password link sent to your email"
        })
    } else {
        res.json({
            message: "user not found.."
        })
    }

}

const resetPassword = async (req, res) => {

    const token = req.body.token
    const newPassword = req.body.password

    const userFromToken = jwt.verify(token, secret)

    //password encrypted
    const salt = bcrypt.genSaltSync(10)
    const hashedPassword = bcrypt.hashSync(newPassword,salt)

    const updatedUser = await userModel.findByIdAndUpdate(userFromToken._id, { password: hashedPassword })
    res.json({
        message: "password updated successfully"
    })

}

const getAllAgents = async (req, res) => {
    try {
        // First get all users with roleId
        const users = await userModel.find({ roleId: { $exists: true } })
            .populate({
                path: 'roleId',
                select: 'name'
            });

        // Filter users to only include those with role name 'agent'
        const agents = users.filter(user => {
            if (!user.roleId || !user.roleId.name) return false;
            return user.roleId.name.toLowerCase() === 'agent';
        });

        // Get properties for each agent
        const agentsWithProperties = await Promise.all(agents.map(async (agent) => {
            const properties = await propertyModel.find({ userId: agent._id });
            return {
                ...agent.toObject(),
                properties: properties
            };
        }));

        res.status(200).json({
            message: "Agents fetched successfully",
            data: agentsWithProperties,
        });
    } catch (err) {
        console.error("Error in getAllAgents:", err);
        res.status(500).json({
            message: "Error fetching agents",
            error: err.message
        });
    }
}

module.exports = {
    addUser,
    getAllUsers,
    getUserById,
    deleteUserById,
    signup,
    loginUser,
    forgotPassword, 
    resetPassword,
    getAllAgents
}

//addUser
//getUser
//deleteUser
//getUserById

//exports

