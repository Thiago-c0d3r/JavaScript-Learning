//o comando .filter serve para filtrar dados de uma array
//ele só funciona dentro de uma variável

//EXEMPLO COM NUMEROS
const numeros=[10,20,30,40]                                    //outra forma de fzr o comando ao lado
var filtrar= numeros.filter(function(n){
    return n>10;
})
filtrar.join(", ")
console.log(filtrar)                          

//EXEMPLO COM STRINGS
const nomes=["titi","vava","manu","tonho","fessora","patrao"]
var filtro=nomes.filter(function(nome){
return nome.length<=4  //o comando ".length" significa tamanho, vc usa esse comando pra saber o tamanho de qlqr coisa
//nesse exemplo é o tamanho do "nome"
});
console.log(filtro)


