const express = require("express");
const http = require('http');
const bodyParser = require("body-parser");
const cors = require("cors");
const morgan = require("morgan");

const app = express();
const router = express.Router();
app.use(morgan("combined"));
app.use(bodyParser.json());
app.use(cors());

router.use((req, res, next) => {
    res.header('Access-Control-Allow-Methods', 'GET');
    next();
});

router.get('/health', (req, res) => {
    const data = {
        uptime: process.uptime(),
        message: 'Ok',
        date: new Date()
    }
    res.status(200).json(data);
});

app.use('/api/orders', router);

const server = http.createServer(app);
server.listen(process.env.PORT || 8081);