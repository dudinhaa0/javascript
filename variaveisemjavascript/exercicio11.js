var nome = "Ana";

function mostrarNome() {
    let nome = "Carlos";
    console.log(nome);
}

mostrarNome();
console.log(nome); 
// Vai ser impresso "Carlos" na primeira chamada da função 
// e "Ana" na segunda chamada, porque a 
// variável "nome" dentro da função tem um escopo local, 
// enquanto a variável "nome" fora da função tem um 
// escopo global.