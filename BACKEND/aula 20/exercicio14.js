const entrada = require('readline-sync');

const produtos = [];
let id = 1;  
const quantidadeProdutos = entrada.questionInt('Quantos produtos deseja cadastrar? ');

for (let i = 0; i < quantidadeProdutos; i++) {
    const nome = entrada.question(`Digite o nome do produto ${i + 1}: `);
    const preco = entrada.questionFloat(`Digite o preço do produto ${i + 1}: `);
    const quantidade = entrada.questionInt(`Digite a quantidade do produto ${i + 1}: `);
    const produto = {
        id: id++,
        nome: nome,
        preco: preco,
        quantidade: quantidade
    };
    produtos.push(produto);
};
console.log('Produtos cadastrados:');
produtos.forEach((produto) => {
    console.log(`ID: ${produto.id}, Nome: ${produto.nome}, Preço: ${produto.preco}, Quantidade: ${produto.quantidade}`);
});


