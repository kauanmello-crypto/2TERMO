const entrada = require("readline-sync");

let notas = [85, 62, 90, 70, 54];

function maiorNota(lista) {
  let maior = lista[0];
  for (let n of lista) if (n > maior) maior = n;
  return maior;
}

function menorNota(lista) {
  let menor = lista[0];
  for (let n of lista) if (n < menor) menor = n;
  return menor;
}

function media(lista) {
  let soma = 0;
  for (let n of lista) soma += n;
  return soma / lista.length;
}

function contarMaiores70(lista) {
  let qtd = 0;
  for (let n of lista) if (n >= 70) qtd++;
  return qtd;
}

function contarMenores70(lista) {
  let qtd = 0;
  for (let n of lista) if (n < 70) qtd++;
  return qtd;
}

console.log("Maior:", maiorNota(notas));
console.log("Menor:", menorNota(notas));
console.log("Média:", media(notas));
console.log(">= 70:", contarMaiores70(notas));
console.log("< 70:", contarMenores70(notas));