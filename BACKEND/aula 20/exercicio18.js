
const fs = require('fs');
const entrada = require('readline-sync');
const produtos = JSON.parse(fs.readFileSync('produtos.json', 'utf8'));
const listarProdutos = () => {
    console.log("========== Lista de Produtos =========");
    console.log(produtos);
};
const pesquisarProduto = () => {
    const id = entrada.questionInt('Digite o ID do produto a ser pesquisado: ');
    const produto = produtos.find(p => p.id === id);
    if (produto) {
        console.log(`Produto encontrado: ID: ${produto.id}, Nome: ${produto.nome}, Preço: ${produto.preco}, Quantidade: ${produto.quantidade}`);
    } else {
        console.log("Produto não encontrado.");
    };
}; 
const calcularEstoque = () => {
    const totalRegistros = produtos.length;
    const totalUnidades = produtos.reduce((total, produto) => total + produto.quantidade, 0);
    const valorFinanceiro = produtos.reduce((total, produto) => total + (produto.preco * produto.quantidade), 0);
    console.log(`Total de Registros: ${totalRegistros}`);
    console.log(`Total de Unidades: ${totalUnidades}`);
    console.log(`Valor Financeiro do Estoque: R$ ${valorFinanceiro.toFixed(2)}`);
};  
const menu = () => {
    console.log("========== Menu =========");
    console.log("1. Listar Produtos");
    console.log("2. Pesquisar Produto por ID");
    console.log("3. Calcular Estoque");
    console.log("4. Sair");
    let opcao;
    do {
        opcao = entrada.questionInt("Escolha uma opção: ");
        switch (opcao) {
            case 1:
                listarProdutos();
                break;
            case 2:
                pesquisarProduto();
                break;
            case 3:
                calcularEstoque();
                break;
            case 4:
                console.log("Saindo...");
                break;
            default:
                console.log("Opção inválida.");
        }
    } while (opcao !== 4);
};
menu();
console.log("Programa encerrado.");