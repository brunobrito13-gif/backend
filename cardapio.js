//Um objeto que representa uma cooisa no mundo real 
const cardapio = [
    { produto: "X-burguer", preco: 18.90, categoria: "lanche"},
    {produto: "polenta frita", preco: 18.00,categoria: "PORCOES"},
    {produto: "laranja", preco: 10.00, categoria: "SUCOS"},
    {produto: "Milkshake", preco: 24.00, categoria:"SOBREMESA" }
];

//console.log(cardapio);
//console.log(cardapio[2]);
//console.log(cardapio[2].produto);
//console.log(cardapio[2].preco);

const pedido = [];
const cliente = {
    nome: "Jenifer Rochelle",
    fidelidade: true 
};

//função que recebe a lista de produtos 
function exibirCardapio(lista) {
console.log("===cardapio===")
console.log(`1. ${lista[0].nome} - R$ ${lista[0].preco} - ${lista[0].categoria}`);
console.log(`2. ${lista[1].nome} - R$ ${lista[1].preco} - ${lista[1].categiria}`);
console.log(`3. ${lista[2].nome} - R$ ${lista[2].preco} - ${lista[2].categoria}`);
console.log(`4. ${lista[3].nome} - R$ ${lista[3].preco} - ${lista[3].categiria}`);
};

exibirCardapio(cardapio)
