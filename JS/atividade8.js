const prompt = require("prompt-sync")();

let altura = Number(prompt("Digite sua altura em metros: "));
let peso = Number(prompt("Digite seu peso em kg: "));

// Cálculo do IMC
let imc = peso / (altura * altura);

console.log("Seu IMC é:", imc.toFixed(2));

// Verificação do IMC
if (imc >= 18.5 && imc <= 24.9) {
    console.log("Seu IMC está dentro do intervalo saudável.");
} 
else {
    console.log("Seu IMC NÃO está dentro do intervalo saudável.");
}