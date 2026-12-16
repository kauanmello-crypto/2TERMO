const fs = require('fs');
const entrada = require('readline-sync');

// Carregar produtos do arquivo JSON
let produtos = [];
try {
    const data = fs.readFileSync('produtos.json', 'utf8');
    produtos = JSON.parse(data);
} catch (error) {
    console.log("Nenhum produto encontrado. Começando com array vazio.");
};
const salvarProdutos = () => {
    fs.writeFileSync('produtos.json', JSON.stringify(produtos, null, 2));
};
const cadastrarProduto = () => {
    const nome = entrada.question('Digite o nome do produto: ');
    const preco = parseFloat(entrada.question('Digite o preço do produto: '));
    const quantidade = entrada.questionInt('Digite a quantidade do produto: ');
    const id = produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 1;
    const produto = { id, nome, preco, quantidade };
    produtos.push(produto);
    salvarProdutos();
    console.log("Produto cadastrado com sucesso.");
};
const listarProdutos = () => {
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    };
    console.log("========== Lista de Produtos =========");
    produtos.forEach(produto => {
        console.log(`ID: ${produto.id}, Nome: ${produto.nome}, Preço: ${produto.preco}, Quantidade: ${produto.quantidade}`);
    });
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
const atualizarProduto = () => {
    const id = entrada.questionInt('Digite o ID do produto a ser atualizado: ');
    const produto = produtos.find(p => p.id === id);
    if (produto) {
        const nome = entrada.question('Digite o novo nome do produto: ');
        const preco = parseFloat(entrada.question('Digite o novo preço do produto: '));
        const quantidade = entrada.questionInt('Digite a nova quantidade do produto: ');
        produto.nome = nome;
        produto.preco = preco;
        produto.quantidade = quantidade;
        salvarProdutos();
        console.log("Produto atualizado com sucesso.");
    } else {
        console.log("Produto não encontrado.");
    }
};
const excluirProduto = () => {
    const id = entrada.questionInt('Digite o ID do produto a ser excluído: ');
    const index = produtos.findIndex(p => p.id === id);
    if (index !== -1) {
        produtos.splice(index, 1);
        salvarProdutos();
        console.log("Produto excluído com sucesso.");
    } else {
        console.log("Produto não encontrado.");
    };
};
const menu = () => {
    console.log("========== Menu =========");   
    console.log("1. Cadastrar Produto");
    console.log("2. Listar Produtos");
    console.log("3. Pesquisar Produto por ID");
    console.log("4. Atualizar Produto");
    console.log("5. Excluir Produto");
    console.log("6. Sair");
    let opcao;
    do {
        opcao = entrada.questionInt("Escolha uma opção: ");
        switch (opcao) {
            case 1:
                cadastrarProduto();
                break;
            case 2:
                listarProdutos();
                break;
            case 3:
                pesquisarProduto();
                break;
            case 4:
                atualizarProduto();
                break;
            case 5:
                excluirProduto();
                break;
            case 6:
                console.log("Saindo...");
                break;
            default:
                console.log("Opção inválida.");
        }
    } while (opcao !== 6);
};
menu();
console.log("Programa encerrado.");