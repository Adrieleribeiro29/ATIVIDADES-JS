const prompt = require("prompt-sync")();

let idade = Number(prompt("Digite sua idade: "));

if (idade < 18) {
    console.log("Usuário menor de idade.");
} 
else if (idade < 60) {
    console.log("Usuário adulto.");
} 
else {
    console.log("Usuário idoso.");
}