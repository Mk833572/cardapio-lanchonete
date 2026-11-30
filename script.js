
const NUMERO_WHATSAPP = "5511999999999";


const pedido = [];

const botoes = document.querySelectorAll(".btn-adicionar");
const listaPedido = document.querySelector("#lista-pedido");
const totalElemento = document.querySelector("#total");
const botaoLimpar = document.querySelector("#limpar");
const botaoFinalizar = document.querySelector("#finalizar");

function calcularTotal(lista) {
  let total = 0;
  for (const item of lista) {
    total += item.preco * item.quantidade;
  }
  return total;
}

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}


function adicionarItem(nome, preco) {
  const itemExistente = pedido.find((item) => item.nome === nome);

  if (itemExistente) {
    itemExistente.quantidade++;
  } else {
    pedido.push({ nome: nome, preco: preco, quantidade: 1 });
  }

  atualizarPedido();
}


function diminuirItem(nome) {
  const posicao = pedido.findIndex((item) => item.nome === nome);
  if (posicao === -1) return; 

  pedido[posicao].quantidade--;

  if (pedido[posicao].quantidade === 0) {
    pedido.splice(posicao, 1);
  }

  atualizarPedido();
}


function criarBotao(texto, descricao, aoClicar) {
  const botao = document.createElement("button");
  botao.textContent = texto;
  botao.className = "btn-quantidade";
  botao.setAttribute("aria-label", descricao); 
  botao.addEventListener("click", aoClicar);
  return botao;
}

function atualizarPedido() {
  listaPedido.innerHTML = "";

  if (pedido.length === 0) {
    const vazio = document.createElement("li");
    vazio.textContent = "Seu pedido está vazio.";
    listaPedido.appendChild(vazio);
  }

  for (const item of pedido) {
    const li = document.createElement("li");

    const texto = document.createElement("span");
    const subtotal = item.preco * item.quantidade;
    texto.textContent = `${item.nome} ×${item.quantidade} - ${formatarPreco(subtotal)}`;

    li.appendChild(criarBotao("−", `Remover um ${item.nome}`, () => diminuirItem(item.nome)));
    li.appendChild(texto);
    li.appendChild(criarBotao("+", `Adicionar mais um ${item.nome}`, () => adicionarItem(item.nome, item.preco)));

    listaPedido.appendChild(li);
  }

  totalElemento.textContent = formatarPreco(calcularTotal(pedido));

  
  botaoFinalizar.disabled = pedido.length === 0;
}

function finalizarPedido() {
  // Segunda proteção: mesmo se o botão for ativado de algum jeito, não envia vazio
  if (pedido.length === 0) {
    alert("Adicione pelo menos um item antes de finalizar.");
    return;
  }

  let mensagem = "Olá! Gostaria de fazer o pedido:\n\n";
  for (const item of pedido) {
    mensagem += `${item.quantidade}x ${item.nome} - ${formatarPreco(item.preco * item.quantidade)}\n`;
  }
  mensagem += `\nTotal: ${formatarPreco(calcularTotal(pedido))}`;

  const link = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
  window.open(link, "_blank", "noopener");
}


for (const botao of botoes) {
  botao.addEventListener("click", () => {
    adicionarItem(botao.dataset.nome, Number(botao.dataset.preco));
  });
}

botaoLimpar.addEventListener("click", () => {
  pedido.length = 0;
  atualizarPedido();
});

botaoFinalizar.addEventListener("click", finalizarPedido);


atualizarPedido();