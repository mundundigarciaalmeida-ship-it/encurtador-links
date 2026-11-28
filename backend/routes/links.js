
// Direciona os pedidos HTTP que chegam ao servidor para o controlador correto.

const express = require('express');
const router = express.Router();
const linkController = require('../controladores/linkController');

// Rota para criar um novo link curto (ex: POST /api/encurtar)
router.post('/api/encurtar', linkController.encurtarLink);

// Rota para redirecionar através do código curto (ex: GET /a1b2c3)
router.get('/:codigo', linkController.redirecionarLink);

module.exports = router;
