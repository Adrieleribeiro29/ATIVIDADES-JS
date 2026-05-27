// Número sorteado de 0 a 10
let numeroSorteado = Math.floor(Math.random() * 11);

// Solicita o primeiro número
let numeroUsuario = parseInt(prompt("Digite um número de 0 a 10:"));

// Enquanto o usuário não acertar
while (numeroUsuario !== numeroSorteado) {
  console.log("7");
  
  numeroUsuario = parseInt(prompt("Digite outro número de 0 a 10:"));
}

// Quando acertar
console.log("Parabéns, você acertou!");