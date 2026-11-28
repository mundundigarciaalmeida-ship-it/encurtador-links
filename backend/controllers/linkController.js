// Contém a lógica que processa os pedidos e decide o que fazer com a informação.

const Link = require('../modelos/Link');
const crypto = require('crypto');

// Gera um código curto aleatório de 6 caracteres (ex: "a1b2c3")
function gerarCodigoCurto() {
  return crypto.randomBytes(3).toString('hex');
}

// 1. Cria e guarda um novo link encurtado
exports.encurtarLink = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({ erro: 'O URL original é obrigatório.' });
    }

    // Verifica se o link já foi encurtado antes para evitar duplicados
    let linkExistente = await Link.findOne({ originalUrl });
    if (linkExistente) {
      return res.status(200).json(linkExistente);
    }

    // Gera um código curto único
    let shortCode = gerarCodigoCurto();
    while (await Link.findOne({ shortCode })) {
      shortCode = gerarCodigoCurto();
    }

    const novoLink = new Link({
      originalUrl,
      shortCode
    });

    await novoLink.save();
    res.status(201).json(novoLink);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao encurtar o link.' });
  }
};

// 2. Procura o link pelo código curto, soma 1 clique e redireciona
exports.redirecionarLink = async (req, res) => {
  try {
    const { codigo } = req.params;
    const link = await Link.findOne({ shortCode: codigo });

    if (!link) {
      return res.status(404).json({ erro: 'Link não encontrado.' });
    }

    link.clicks += 1;
    await link.save();

    return res.redirect(link.originalUrl);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao redirecionar.' });
  }
};
