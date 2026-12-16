const entrada = require('readline-sync');

const nome = entrada.question("Nome do Aluno: ");
const n1 = entrada.questionFloat("Nota 1: ");
const n2 = entrada.questionFloat("Nota 2: ");
const n3 = entrada.questionFloat("Nota 3: ");
const n4 = entrada.questionFloat("Nota 4: ");


const media = (n1 + n2 + n3 + n4 ) / 4;

console.log(`\nMedia final de ${nome}: ${media.toFixed(2)}`);
