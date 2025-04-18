const express = require("express") //express....
const mongoose = require("mongoose")
const cors = require("cors")
//express object..
const app = express()
app.use(cors()) // *
app.use(express.json()) //to accept data as json...


//import role routes
const roleRoutes = require("./src/routes/RoleRoutes")
app.use(roleRoutes)

//userRoutes
const userRoutes = require("./src/routes/UserRoutes")
app.use(userRoutes)

const stateRoutes = require("./src/routes/StateRoutes")
app.use("/state", stateRoutes)

const cityRoutes = require("./src/routes/CityRoutes")
app.use("/city", cityRoutes)


const areaRoutes = require("./src/routes/AreaRoutes")
app.use("/area", areaRoutes)

const categoryRoutes = require("./src/routes/CategoryRoutes")
app.use("/category", categoryRoutes)

const propertyModel = require("./src/routes/PropertyRoutes")
const savedPropertyRoutes = require("./src/routes/SavedPropertyRoutes")

app.use("/property", propertyModel)
app.use("/saved-property", savedPropertyRoutes)

const furnishingStatusModel = require("./src/routes/FurnishingStatusRoutes")
app.use("/furnishingStatus", furnishingStatusModel)

// Add admin routes
const adminRoutes = require("./src/routes/AdminRoutes")
app.use("/admin", adminRoutes)

// Add message routes
const messageRoutes = require("./src/routes/MessageRoutes")
app.use("/message", messageRoutes)

mongoose.connect("mongodb://127.0.0.1:27017/new_real_estate").then(() => {
    console.log("database connected....")
})


//server creation...
const PORT = 3000
app.listen(PORT, () => {
    console.log("server started on port number ", PORT)
})