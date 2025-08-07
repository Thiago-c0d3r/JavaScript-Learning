//o comando .foreach 
// é como se fosse um laço de repetição com uma function dentro 
//o tanto de dados dentro do array vai ser o tanto de vezes q os comandos dentro do foreach vao ser executados,
//o parametro da função (os parenteses), são os dados dentro do array(vava e titi)
var nome=["vava","titi"]
nome.forEach(function(nomes){
console.log("bem vindo(a) "+nomes)
})
//otro caso
var numbers=[10,20,30]
numbers.forEach(function(valores){
    console.log(valores+10)
})