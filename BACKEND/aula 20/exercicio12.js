const entrada = require("readline-sync");

const produtos = [];
let id = 1;

function adicionarProduto() {
    const produto = {
        id: id++,
        nome: entrada.question("Digite o nome do produto: ")
    };
    produtos.push(produto);
    console.log("Produto adicionado com sucesso!");
}

function listarProdutos() {
    if (produtos.length === 0) {
        console.log("Nenhum produto na lista.");
    } else {
        console.log("Lista de produtos:");
        produtos.forEach((p, index) => {
            console.log(`${index + 1}. ${p}`);
        });
    }
}

function pesquisarProduto() {
    const nome = entrada.question("Digite o nome do produto a ser pesquisado: ");
    const indice = produtos.indexOf(nome);
    if (indice !== -1) {
        console.log(`Produto encontrado: ${produtos[indice]}`);
    } else {
        console.log("Produto não encontrado.");
    }
}
