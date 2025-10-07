const express = require("express")
const router = express.Router();

// declare the home route
router.get('/', (reg,res)=>{
    res.json({"message":"welcome to the calculator API"})
})

// addition
router.post('/add',(req,res)=>{
    const {number1,number2} =req.body
    const sum = number1 + number2
    res.json({message: "Addition successfull",number1, number2,result:sum})
})

//  substraction
router.post('/substract', (req, res) => {
  const { number1, number2 } = req.body;
  const sub = Number(number1) - Number(number2);
  res.json({message: "Subtraction successful",number1,number2,result:sub});
})

//  multiplication
router.post('/multiply',(req,res)=>{
    const { number1, number2 } = req.body;
    const mult = Number(number1) * Number(number2);
    res.json({message:"multiplication successful",result:mult});
})

router.post('/simpleInterest',(req,res)=>{
    const {principle, rate, time} = req.body
    const simpleInterest = (principle * rate * time) / 100
    res.json({message: "Simple Interest calculated successfully", principle, rate, time, result: simpleInterest})
})


// export the router to make it accessible all aver the application
module.exports = router;