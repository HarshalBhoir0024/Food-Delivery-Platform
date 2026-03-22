const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db")

const foodRoutes = require("./routes/foodRoutes")
const orderRoutes = require("./routes/orderRoutes")

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/foods", foodRoutes)
app.use("/orders", orderRoutes)

app.listen(5000, () => {
  console.log("Server running 5000")
})