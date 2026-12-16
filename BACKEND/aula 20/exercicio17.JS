// Salvando dados em JSON 8 XP
// Cadastre vários produtos em um array de objetos. Ao encerrar, salve todos em produtos.json. Use o
// módulo fs e formate o JSON com indentação.
const entrada = require('readline-sync');
const fs = require('fs');

const produtos = [];
let id = 1;  
const quantidadeProdutos = entrada.questionInt('Quantos produtos deseja cadastrar? ');
const cadastrarProdutos = () => {
    for (let i = 0; i < quantidadeProdutos; i++) {
        const nome = entrada.question(`Digite o nome do produto ${i + 1}: `)
        const preco = entrada.questionFloat(`Digite o preco do produto ${i + 1}: `);
        const quantidade = entrada.questionInt(`Digite a quantidade do produto ${i + 1}: `);
        const produto = {
            id: id++,
            nome: nome,
            preco: preco,
            quantidade: quantidade
        };
        produtos.push(produto);
    };
    const jsonProdutos = JSON.stringify(produtos, null, 2);
    fs.writeFileSync('produtos.json', jsonProdutos);
    console.log("Produtos cadastrados e salvos em produtos.json");
};
cadastrarProdutos();
console.log("========== Produtos Cadastrados =========");
console.log(produtos);
const atualizarProduto = () => {
    const id = entrada.questionInt('Digite o ID do produto a ser atualizado: ');
    const produto = produtos.find(p => p.id === id);
    if (produto) {
        const novoNome = entrada.question(`Digite o novo nome do produto (atual: ${produto.nome}): `);
        const novoPreco = entrada.questionFloat(`Digite o novo preco do produto (atual: ${produto.preco}): `);
        const novaQuantidade = entrada.questionInt(`Digite a nova quantidade do produto (atual: ${produto.quantidade}): `);
        produto.nome = novoNome;
        produto.preco = novoPreco;
        produto.quantidade = novaQuantidade;
        console.log("Produto atualizado com sucesso.");
    } else {
        console.log("Produto não encontrado.");
    }
};
const excluirProduto = () => {
    const id = entrada.questionInt('Digite o ID do produto a ser excluído: ');
    const indice = produtos.findIndex(p => p.id === id);    
    const produto = produtos[indice];
    if (indice !== -1) {
        produtos.splice(indice, 1);
        console.log(`Produto ${produto.nome} excluído com sucesso.`);
    } else {
        console.log("Produto não encontrado.");
    };
        const jsonProdutos = JSON.stringify(produtos, null, 2);
        fs.writeFileSync('produtos.json', jsonProdutos);
        console.log("Produtos atualizados e salvos em produtos.json");
};
const listarProdutos = () => {
    console.log("========== Lista de Produtos =========");
    produtos.forEach(produto => {
        console.log(`ID: ${produto.id}, Nome: ${produto.nome}, Preço: ${produto.preco}, Quantidade: ${produto.quantidade}`);
    });
};
const menu = () => {
    let opcao;
    do {
        console.log("========== Menu =========");
        console.log("1. Cadastrar Produto");
        console.log("2. Atualizar Produto");
        console.log("3. Excluir Produto");
        console.log("4. Listar Produtos");
        console.log("5. Sair");
        opcao = entrada.questionInt("Escolha uma opção: ");
        switch (opcao) {
            case 1:
                cadastrarProdutos();
                break;
            case 2:
                atualizarProduto();
                break;
            case 3:
                excluirProduto();
                break;
            case 4:
                listarProdutos();
                break;
            case 5:
                console.log("Saindo...");
                break;
            default:
                console.log("Opção inválida.");
        }
    } while (opcao !== 5);
};
menu();
console.log("Programa encerrado.");