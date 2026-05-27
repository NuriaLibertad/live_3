
let contadorItens = 0;

const textoCarrinho = document.querySelector('#carrinho-contador a');
const botoesComprar = document.querySelectorAll('.btn-comprar');

botoesComprar.forEach(botao => {
    botao.addEventListener('click', () => {

        contadorItens++;

        textoCarrinho.textContent = `Items: ${contadorItens}`;


        alert('incluido no carrinho star');
    });
});