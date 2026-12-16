const entrada = require("readline-sync");

let produto = {
  id: 1,
  nome: "Teclado",
  preco: 100,
  quantidade: 3
};

let valorEstoque = produto.preco * produto.quantidade;

console.log("ID:", produto.id);
console.log("Nome:", produto.nome);
console.log("Preço:", produto.preco);
console.log("Quantidade:", produto.quantidade);
console.log("Valor em estoque:", valorEstoque);