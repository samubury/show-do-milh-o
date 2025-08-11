let carrinho = [];
let total = 0;

function adicionarAoCarrinho(nome, preco) {
  carrinho.push({ nome, preco });
  total += preco;
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  lista.innerHTML = "";
  carrinho.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.nome} - ${item.preco} pontos`;
    lista.appendChild(li);
  });
  document.getElementById("total").textContent = total;
}

function finalizarTroca() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }
  alert("✅ Troca realizada com sucesso!");
  carrinho = [];
  total = 0;
  atualizarCarrinho();
}
