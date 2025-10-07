const express = require("express")
const router =express.Router();

router.post('/interest',(req,res)=>{
    const {principle, rate, time} = req.body
    const si = (principle*rate*time) /100
    res.json({message:"simple interest calculated successfully", answer:si})
})




module.exports = router;