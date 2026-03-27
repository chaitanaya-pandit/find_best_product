
const search_service= require("../src/Product-service")

exports.searchproduct=async(req,res)=>{
    const search_item= req.query.q
    search_service.product_service(search_item)
   
}