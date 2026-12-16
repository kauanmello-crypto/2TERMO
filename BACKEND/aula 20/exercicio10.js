const entrada = require("readline-sync");

const nomes = [];

const quantidade = entrada.questionInt(
    "Quantos nomes deseja cadastrar? "
);

for (let i = 0; i < quantidade; i++) {
    let nome = entrada.question(
        `Digite o nome ${i + 1}: `
    );

    nomes.push(nome);
}

console.log("\nNoMES cadastradas:");
console.log(nomes);

console.log(`Quantidade de nomes: ${nomes.length}`);