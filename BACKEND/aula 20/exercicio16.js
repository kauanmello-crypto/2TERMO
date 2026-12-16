const entrada = require('readline-sync');

const produtos = [];
let id = 1;  
const quantidadeProdutos = entrada.questionInt('Quantos produtos deseja cadastrar? ');
const buscarIndice = (produtos, id) => {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) { 
            return i;
        };
    }
    return -1;
};
const buscarProdutoPorId = (produtos, id) => {
    const indice = buscarIndice(produtos, id);
    return indice !== -1 ? produtos[indice] : null;
};
const cadastrarProdutos = () => {
    for (let i = 0; i < quantidadeProdutos; i++) {
        const nome = entrada.question(`Digite o nome do produto ${i + 1}: `)
        const preco = entrada.questionFloat(`Digite o preco do produto ${i + 1}: `);
        const quantidade = entrada.questionInt(`Digite a quantidade do produto ${i + 1}: `);
        const produto = {
            id: id++,
            nome: nome,
            preco: preco,
            quantidade: quantidade
        };
        produtos.push(produto);
    }; 
    console.log("========== Cadastrados =================")
    console.log('Produtos cadastrados:');
    produtos.forEach((produto) => {
        console.log(`ID: ${produto.id}, Nome: ${produto.nome}, Preço: ${produto.preco}, Quantidade: ${produto.quantidade}`);
    });
};
const buscarProduto = () => {
    const id = entrada.questionInt('Digite o ID do produto a ser pesquisado: ');
    const produto = buscarProdutoPorId(produtos, id);
    if (produto) {
        console.log(`Produto encontrado: ${produto.nome}, Preco: ${produto.preco}, Quantidade: ${produto.quantidade}`);
    } else {
        console.log("Produto não encontrado.");
    }
};
cadastrarProdutos();
console.log("========== Pesquisa =========")
buscarProduto();
const atualizarProduto = () => {
    const id = entrada.questionInt('Digite o ID do produto a ser atualizado: ');
    const produto = buscarProdutoPorId(produtos, id);
    if (produto) {
        const novoNome = entrada.question(`Digite o novo nome do produto (atual: ${produto.nome}): `);
        const novoPreco = entrada.questionFloat(`Digite o novo preco do produto (atual: ${produto.preco}): `);
        const novaQuantidade = entrada.questionInt(`Digite a nova quantidade do produto (atual: ${produto.quantidade}): `);
        produto.nome = novoNome;
        produto.preco = novoPreco;
        produto.quantidade = novaQuantidade;
        console.log("Produto atualizado com sucesso.");
    } else {
        console.log("Produto não encontrado.");
    }
};
const deletarProduto = () => {
    const id = entrada.questionInt('Digite o ID do produto a ser deletado: ');
    const indice = buscarIndice(produtos, id);
    if (indice !== -1) {
        produtos.splice(indice, 1);
        console.log("Produto deletado com sucesso.");
    } else {
        console.log("Produto não encontrado.");
    }
}; 
console.log("========== Atualização =========")
atualizarProduto();
console.log("========== Deleção =========") 
deletarProduto();
console.log("========== Produtos Atualizados =========")
produtos.forEach((produto) => {
    console.log(`ID: ${produto.id}, Nome: ${produto.nome}, Preço: ${produto.preco}, Quantidade: ${produto.quantidade}`);
});
console.log("========== Fim do Programa =========")