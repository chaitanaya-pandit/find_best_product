const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;
const { createProxyMiddleware } = require('http-proxy-middleware');

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET","POST"],
    credentials: true
}));

app.use(express.json());


app.use('/search',createProxyMiddleware({
    target: 'http://localhost:5001',
    changeOrigin: true,

    pathRewrite: {
        '^/search': ''
    },

}));

app.use("/compare",createProxyMiddleware({
    target: "http://localhost:5002",
    changeOrigin: true,
    pathRewrite: {
        '^/compare':  ""
    }
}))


app.listen(PORT, () => {
    console.log(`API Gateway is running on port ${PORT}`);
});