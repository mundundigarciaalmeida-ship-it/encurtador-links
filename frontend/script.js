// Gere a interação do utilizador na página e comunica com a API do servidor.

const form = document.getElementById('linkForm');
const inputUrl = document.getElementById('originalUrl');
const divResultado = document.getElementById('resultado');
const linkCurtoEl = document.getElementById('shortenedLink');

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const originalUrl = inputUrl.value.trim();
  if (!originalUrl) return;

  try {
    const resposta = await fetch('/api/encurtar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ originalUrl })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      alert(dados.erro || 'Não foi possível encurtar o link.');
      return;
    }

    const urlFinal = `${window.location.origin}/${dados.shortCode}`;
    linkCurtoEl.href = urlFinal;
    linkCurtoEl.textContent = urlFinal;
    divResultado.classList.remove('oculto');
  } catch (erro) {
    alert('Erro de ligação ao servidor.');
  }
});
