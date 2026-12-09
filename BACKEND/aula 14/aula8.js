const input = require("prompt-sync") ({sigint: true});
const fs = require("node:fs");
const arquivo = __dirname + "/produtos.json";

if(!fs.existsSync (arquivo)) {
    fs.writeFileSync (arquivo, "[]", "utf8");
}


let produtos;
try {
    const texto = fs.readFileSync(arquivo, "Utf8")
    produtos = JSON.parse(texto);
    if (!Array.isArray (produtos)) {
        throw new Error("O arquivo precisa conter um array.");
    }
} catch(erro) {
    console.log("Nao foi possivel ler produtos.json. Confira o arquivo.")
    process.exit(1)
}


function buscarIndice (produtos, id) {
    for (let i=0; i<produtos.length; i++) {
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}


function cadastrarProduto(id, nome, quantidade) {
    if (!Number.isInteger (id) || id <= 0) {
        console.log("O ID deve ser um inteiro positivo.");
        return;
    }
    if (nome.trim() === "") {
        console.log("Preencha o nome.");
        return;
    }
    if (!Number.isInteger (quantidade) || quantidade < 0) {
        console.log("A quantidade deve ser um inteiro a partir de zero.");
        return;
    }
    if (buscarIndice (produtos, id) !== -1) {
        console.log("Este ID já foi cadastrado!");
    }


    const produto = {
        id: id,
        nome: nome.trim(),
        quantidade: quantidade
    };
    produtos.push(produto)

    const textoAtualizado = JSON.stringify(produtos, null, 2);
    fs.writeFileSync(arquivo, textoAtualizado, "utf8");
    console.log("Produto cadastrado e salvo no JSON");
}
while (true) {
    console.log("\nCADASTRO DE PRODUTO");
    const id = Number(input("ID: (0 para sair)"));
if (id === 0) {
    console.log("Cadastro encerrado. Os dados salvos em produtos.json;");
    break;
}
    const nome = input("nome: ");
    const quantidade = Number(input("Quantidade: "));
    cadastrarProduto(id, nome, quantidade);

}
