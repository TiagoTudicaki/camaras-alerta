const express = require('express');
const camaraController = require('../controllers/camarasController');
const router = express.Router();

router.post("/camaras/avaliar", camaraController.avaliar);


module.exports =router;