const entrada = require("readline-sync");
const nome = entrada.question("Nome: ");
const idade = entrada.questionInt("Idade: ");
const cidade = entrada.question("cidade: ");
console.log(`Ola, ${nome}! Voce tem ${idade} anos e mora em ${cidade}`)
