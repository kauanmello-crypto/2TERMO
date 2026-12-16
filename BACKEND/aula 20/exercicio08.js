const entrada = require("readline-sync");

const usuario = entrada.question("Usuario:")
const senha = entrada.question("Senha:")

while (usuario != "admin" || senha != "1234") {
   
    const usuario = entrada.question("Usuario:")
const senha = entrada.question("Senha:")
 console.log("Usuario ou senha incorreto")
}

console.log(`Usuario: ${usuario} | Senha: ${senha} -> Acesso permitido`)
