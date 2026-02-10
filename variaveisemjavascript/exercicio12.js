let idade = 25;

if (true) {
    var idade = 30;
    console.log("Dentro do bloco:", idade); 
}

console.log("Fora do bloco:", idade); 

// O código vai imprimir "Dentro do bloco: 30" e "Fora do bloco: 25". 
// Isso ocorre porque a variável "idade" declarada dentro do bloco "if" 
// é diferente da variável "idade" declarada fora do bloco. 
// A variável dentro do bloco tem um escopo limitado ao bloco, 
// enquanto a variável fora do bloco tem um escopo global.
// Portanto, as alterações feitas na variável dentro do 
// bloco não afetam a variável fora do bloco.

