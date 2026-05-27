// Valor original do produto
let valorProduto = 1000;

// Solicita o código promocional
let codigo = prompt(
  "Informe o código promocional:\n" +
  "DESC1 - 05% de desconto\n" +
  "DESC2 - 10% de desconto\n" +
  "DESC3 - 15% de desconto\n" +
  "DESC4 - 20% de desconto\n" +
  "DESC5 - 25% de desconto"
);

let desconto = 0;
let valorComDesconto;

// Estrutura switch
switch (codigo) {
  case "DESC1":
    desconto = 5;
    console.log("5% de desconto");
    break;

  case "DESC2":
    desconto = 10;
    console.log("10% de desconto");
    break;

  case "DESC3":
    desconto = 15;
    console.log("15% de desconto");
    break;

  case "DESC4":
    desconto = 20;
    console.log("20% de desconto");
    break;

  case "DESC5":
    desconto = 25;
    console.log("25% de desconto");
    break;

  default:
    console.log("Erro: código promocional inválido.");
    break;
}

// Aplica o desconto se o código for válido
switch (desconto > 0) {
  case true:
    valorComDesconto = valorProduto - (valorProduto * desconto / 100);

    console.log("Valor original do produto: R$ " + valorProduto);
    console.log("Valor com desconto: R$ " + valorComDesconto);
    break;
}