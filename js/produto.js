document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));

  const produto = produtos.find(p => p.id === productId);

  if (produto) {
    document.getElementById('product-image').src = produto.imagem;
    document.getElementById('product-image').alt = produto.nome;
    document.getElementById('product-name').textContent = produto.nome;
    document.getElementById('product-description').textContent = produto.descricao;
    document.getElementById('product-seller').textContent = `Anunciado por: ${produto.vendedor}`;
    document.getElementById('product-location').textContent = produto.localizacao;
    document.title = `${produto.nome} - GARAG-E`;
  } else {
    const mainContent = document.querySelector('main .row');
    if (mainContent) {
        mainContent.innerHTML = '<h1 class="text-center text-danger">Produto não encontrado!</h1>';
    }
  }
});