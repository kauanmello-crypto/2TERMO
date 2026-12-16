const entrada = require('readline-sync');

const num1 = Number(prompt("Digite o primeiro número:"));
const num2 = Number(prompt("Digite o segundo número:"));

const soma = num1 + num2;
const subtracao = num1 - num2;
const multiplicacao = num1 * num2;

console.log(`Números: ${num1} e ${num2}`);
console.log(`Soma: ${soma}`);
console.log(`Subtração: ${subtracao}`);
console.log(`Multiplicação: ${multiplicacao}`);


if (num2 !== 0) {
  const divisao = num1 / num2;
  const resto = num1 % num2;
  console.log(`Divisão: ${divisao}`);
  console.log(`Resto: ${resto}`);
} else {
  console.log("Divisão: Não é possível dividir por zero.");
  console.log("Resto: Não é possível calcular o resto por zero.");
}