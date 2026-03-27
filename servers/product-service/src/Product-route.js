const express = require('express');
const cors = require("cors");
const router = express.Router()
const product_control= require("../src/Product-controller")
const PORT = 5001;


router.get('', product_control.searchproduct)

    

module.exports = router;

