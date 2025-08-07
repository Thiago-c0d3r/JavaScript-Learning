//o comando ".indexOf" é utilizado para localizar a posição de um dado dentro do array
//veja abaixo
//           0       1      2       3
var nomes=["titi","vava","manu","fessora"]
var posição=nomes.indexOf("manu")
console.log(posição)
//se o index te mostrar -1 no console é pq o dado q vc ta procurando a posição n existe

//o comando .findIndex que procura a index/posição de um dado na sua array, analisando todos os dados do array
const position = nomes.findIndex(function(pessoa){
    return pessoa === "titi" //aq ele só vai retornar qnd a "pessoa" for "titi"
})
console.log(position)