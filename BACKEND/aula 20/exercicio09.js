const entrada = require('readline-sync');
const somar = (a, b) => a + b;
const subtrair = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => {
    if (b === 0) {
        console.log("Erro: Divisao por zero nao e permitida.");
        return null;
    }
    return a / b;
};
const menu = () => {
    console.log("Escolha a operacao:");
    console.log("1 - Somar");
    console.log("2 - Subtrair");
    console.log("3 - Multiplicar");
    console.log("4 - Dividir");
};
const executarOperacao = (opcao, a, b) => {
    switch (opcao) {
        case 1: 
            return somar(a, b);
        case 2: 
            return subtrair(a, b);
        case 3: 
            return multiplicar(a, b);
        case 4: 
            return dividir(a, b);
        default:
            console.log("Opção invalida.");
            return null;
    };
};
const a = parseFloat(entrada.question('Digite o primeiro número: '));
const b = parseFloat(entrada.question('Digite o segundo número: '));
menu();
const opcao = entrada.questionInt('Digite a opção desejada: ');
const resultado = executarOperacao(opcao, a, b);
if (resultado !== null) {
    console.log(`Resultado: ${resultado}`);
};
