
const pedido = [];


const botoes = document.querySelectorAll(".btn-adicionar");
const listaPedido = document.querySelector("#lista-pedido");
const totalElemento = document.querySelector("#total");
const botaoLimpar = document.querySelector("#limpar");


function calcularTotal(lista) {
  let total = 0;
  for (const item of lista) {
    total += item.preco;
  }
  return total;
}


function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}


function atualizarPedido() {
  listaPedido.innerHTML = ""; 

  for (const item of pedido) {
    const li = document.createElement("li");
    li.textContent = `${item.nome} - ${formatarPreco(item.preco)}`;
    listaPedido.appendChild(li);
  }

  totalElemento.textContent = formatarPreco(calcularTotal(pedido));
}


for (const botao of botoes) {
  botao.addEventListener("click", () => {
    pedido.push({
      nome: botao.dataset.nome,
      preco: Number(botao.dataset.preco), 
    });
    atualizarPedido();
  });
}


botaoLimpar.addEventListener("click", () => {
  pedido.length = 0;
  atualizarPedido();
});