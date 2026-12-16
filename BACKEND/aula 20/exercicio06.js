
const entrada = require('readline-sync');
const valorCompra = parseFloat(entrada.question('Digite o valor da compra: '));
const calcularDesconto = (valor) => {
    let desconto = 0;
    if (valor >= 100 && valor < 300) {
        desconto = 0.05;
    } else if (valor >= 300 && valor < 500) {
        desconto = 0.10;
    } else if (valor >= 500) {
        desconto = 0.15;
    };
    return desconto;
};
const desconto = calcularDesconto(valorCompra);
const valorDesconto = valorCompra * desconto;
const valorTotal = valorCompra - valorDesconto;
console.log(`Valor original: R$ ${valorCompra.toFixed(2)}`);
console.log(`Desconto aplicado: R$ ${valorDesconto.toFixed(2)}`);
console.log(`Valor total a pagar: R$ ${valorTotal.toFixed(2)}`);
