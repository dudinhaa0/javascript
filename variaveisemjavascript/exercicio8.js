//VAR: É um escopo de Função. Permite redeclaração.
var nome = "Carlos";
if(true){
    var nome = "Minho";
}
console.log("Nome - ", nome);
//O código vazou, o que faz com que a variável seja sobrescrita

//LET: É um escopo de Bloco. Valor mutável.
let idade = 25;
if(true){
    let idade = 30;
}
console.log("Idade - ", idade);
//O código não vazou, o que faz com que a variável mantenha seu valor original

//CONST: É um escopo de Bloco. Valor imutável.
const cidade = "São Paulo";
if(true){
    const cidade = "Rio de Janeiro";
}
console.log("Cidade - ", cidade);
//O não vazou, o que faz com que a variável mantenha seu valor original. 
