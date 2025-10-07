// import the express module
const express=require("express")
const cors = require('cors')

// create an express based application

const app = express()

const PORT = 3000

// allow the application to receive json data
app.use(express.json())

app.use(cors())

// IMPORT the calculator routes
const calc = require('./route/calc')
app.use("/api/calculator", calc)

// specifiy the routes for calculating simple interest
const simpleInterest = require('./route/simpleInterest')
app.use("/api",simpleInterest)

app.listen(PORT,()=>{
    console.log("Server running on port 3000")
})