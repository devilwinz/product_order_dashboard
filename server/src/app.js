require('dotenv').config();
const express = require("express");

const OrderController = require('./app/http/controllers/OrderController.js');
const AuthController = require('./app/http/controllers/AuthController.js');

const AuthMiddleware = require('./app/http/middleware/authMiddleware.js');

const OrderRequest = require('./app/http/requests/OrderRequest.js');

const http = require('http');
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const router = express.Router();

app.use(bodyParser.json());
app.use(cors());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`, req.body);
  next();
});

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

// Authentication routes
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.get('/me', AuthMiddleware.authenticate, AuthController.me);

router.use('/orders', AuthMiddleware.authenticate);

// Order routes
router.get('/orders', OrderController.index);
router.get('/orders/:id', OrderController.show);
router.post('/orders', OrderRequest, OrderController.store);
router.put('/orders/:id', OrderRequest, OrderController.update);
router.delete('/orders/:id', OrderController.destroy);

app.use('/api', router);

const server = http.createServer(app);
server.listen(process.env.PORT || 8081);