const express=require("express")
const cors=require("cors")
const app=express()
const port=5002
app.use(cors({
    origin:"http://localhost:5173",
    methods:["GET","POST"],
    credentials:true
}))

app.get("",(req,res)=>{
    const compare_product_info=req.query.q
    console.log("frontend giver",compare_product_info)
   
    res.status(200).json({
        success: true,
        data: compare_product_info
    });
})
app.listen(port,()=>{
    console.log(`comparison-feature is running on port ${port}`)
})