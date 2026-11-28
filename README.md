# Encurtador de Links

Aplicação web simples para encurtar links, construída com Node.js, Express, MongoDB e HTML/CSS/JavaScript.

## Estrutura do projeto

- `package.json` — Configuração do projeto e dependências (`express` e `mongoose`).
- `backend/servidor.js` — Inicializa o servidor Express, liga ao MongoDB e serve os ficheiros estáticos.
- `backend/modelos/Link.js` — Define o esquema dos links na base de dados.
- `backend/controladores/linkController.js` — Contém a lógica para criar códigos curtos e redirecionar.
- `backend/rotas/links.js` — Define as rotas da API e de redirecionamento.
- `front-end/index.html` — Estrutura da interface do utilizador.
- `front-end/style.css` — Estilos visuais da página.
- `front-end/script.js` — Comunicação entre o formulário e o servidor.

## Como executar localmente

1. Instala as dependências:
   ```bash
   npm install
   
