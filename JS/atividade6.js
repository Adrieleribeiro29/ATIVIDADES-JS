const prompt = require("prompt-sync")();

let idade = Number(prompt("Digite sua idade: "));

if (idade >= 18) {
    console.log("Você pode dirigir.");
} 
else {
    console.log("Você ainda não pode dirigir.");
}