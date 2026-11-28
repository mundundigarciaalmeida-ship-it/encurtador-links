// É o ponto de entrada que inicializa a aplicação e liga todas as partes.

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const linksRoutes = require('./rotas/links');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/encurtador-links';

// Permite ler dados em JSON enviados no corpo dos pedidos
app.use(express.json());

// Serve os ficheiros estáticos da pasta front-end (ex: index.html)
app.use(express.static(path.join(__dirname, '..', 'front-end')));

// Ligação ao MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('Ligado ao MongoDB com sucesso.'))
  .catch((erro) => console.error('Erro ao ligar ao MongoDB:', erro));

// Regista as rotas de encurtamento e redirecionamento
app.use('/', linksRoutes);

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor a correr na porta ${PORT}`);
});

