const entrada = require('readline-sync');
const fs = require('fs');
const produtos = [];

// Carregar produtos do arquivo JSON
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
        const entradaEstoque = () => {
            const id = entrada.questionInt('Digite o ID do produto para entrada de estoque: ');
            const produto = produtos.find(p => p.id === id);
            if (produto) {
                const quantidadeEntrada = entrada.questionInt('Digite a quantidade a ser adicionada: ');
                produto.quantidade += quantidadeEntrada;
                salvarProdutos();
                console.log("Entrada de estoque registrada com sucesso.");
            } else {
                console.log("Produto não encontrado.");
            }
        };
        const saidaEstoque = () => {
            const id = entrada.questionInt('Digite o ID do produto para saída de estoque: ');
            const produto = produtos.find(p => p.id === id);
            if (produto) {
                const quantidadeSaida = entrada.questionInt('Digite a quantidade a ser retirada: ');    
            if (quantidadeSaida <= produto.quantidade) {
                produto.quantidade -= quantidadeSaida;
                salvarProdutos();
                console.log("Saída de estoque registrada com sucesso.");
            } else {
                console.log("Quantidade insuficiente em estoque.");
            };
        } else {
            console.log("Produto não encontrado.");
        };
    };
    const relatorioEstoque = () => {
        if (produtos.length === 0) {
            console.log("Nenhum produto cadastrado.");
        } else {
            console.log("Relatório de Estoque:");
            produtos.forEach(produto => {
                console.log(`ID: ${produto.id}, Nome: ${produto.nome}, Preço: ${produto.preco}, Quantidade: ${produto.quantidade}`);
            });
        }
    };
    const menu = () => {
        console.log("========== Menu =========");   
        console.log("1. Cadastrar Produto");
        console.log("2. Listar Produtos");
        console.log("3. Consultar Produto por ID");
        console.log("4. Atualizar Produto");
        console.log("5. Excluir Produto");
        console.log("6. Entrada de Estoque");
        console.log("7. Saída de Estoque");
        console.log("8. Relatório de Estoque");
        console.log("0. Sair");
        let opcao;
        const executarOpcao = () => {
            switch (opcao) {
                case 1:
                    cadastrarProduto();
                    break;
                case 2:
                    listarProdutos();
                    break;
                case 3:
                    consultarProduto();
                    break;
                case 4:
                    atualizarProduto();
                    break;
                case 5:
                    excluirProduto();
                    break;
                case 6:
                    saidaEstoque();
                    break;
                case 7:
                    relatorioEstoque();
                    break;
                case 0:
                    console.log("Encerrando o programa.");
                    return;
                default:
                    console.log("Opção inválida. Tente novamente.");
            };
            console.log("========== Menu =========");
            console.log("1. Cadastrar Produto");
            console.log("2. Listar Produtos");
            console.log("3. Consultar Produto por ID");
            console.log("4. Atualizar Produto");
            console.log("5. Excluir Produto");
            console.log("6. Entrada de Estoque");
            console.log("7. Saída de Estoque");
            console.log("8. Relatório de Estoque");
            console.log("0. Sair");
            opcao = entrada.questionInt('Digite a opção desejada: ');
            executarOpcao();
        };
        opcao = entrada.questionInt('Digite a opção desejada: ');
        executarOpcao();
    };
    const menu = () => {
        console.log("========== Menu =========");   
        console.log("1. Cadastrar Produto");  
        console.log("2. Listar Produtos");  
        console.log("3. Consultar Produto por ID");
        console.log("4. Atualizar Produto");  
        console.log("5. Excluir Produto");
        console.log("6. Entrada de Estoque");
        console.log("7. Saída de Estoque");
        console.log("8. Relatório de Estoque");
        console.log("0. Sair");
        let opcao;
        const executarOpcao = () => {
            switch (opcao) {
                case 1: 
                    cadastrarProduto();
                    break;
                case 2: