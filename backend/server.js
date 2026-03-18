const express = require("express")
const cors = require("cors")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

// DB
require("./config/db")

// Routes
const contactRoutes = require("./routes/contactRoutes")
app.use("/api/contact", contactRoutes)

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀")
})