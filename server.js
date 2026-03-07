const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

const hotels = [

{
id:1,
name:"Grand Palace Hotel",
city:"Paris",
price:25000
},

{
id:2,
name:"Royal Crown Resort",
city:"Dubai",
price:32000
}

]

app.get("/hotels",(req,res)=>{

res.json(hotels)

})

app.post("/booking",(req,res)=>{

const data=req.body

res.json({
message:"Booking confirmed",
booking:data
})

})

app.listen(5000,()=>{

console.log("Server running on port 5000")

})