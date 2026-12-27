const express = require('express');
const camaraController = require('../controllers/camarasController');
const router = express.Router();

router.post("/camaras/avaliar", camaraController.avaliar);
router.patch("/alarmes/:id/resetar", camaraController.resetar);


module.exports =router;