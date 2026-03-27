const express = require('express');
const cors = require("cors");
const router= require("../product-service/src/Product-route")

const app = express();
const PORT = 5001;


app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
}));
app.use(express.json());


app.get('',router);

app.listen(PORT, () => {
    console.log(`Product Service is running on port ${PORT}`);
});