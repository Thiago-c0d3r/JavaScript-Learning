//comando .map assim como o .foreach ele analisa cada dado do array
//soq ele n altera o array q ele ta operando ele cria uma nova array
//diferente do .foreach, ele só funciona dentro de uma variável
//VEJA:
const pessoas=["jao","lele","nate"]

const resultado= pessoas.map(function(p){
    return p + " estudante"
})
console.log (resultado)//essa é a nova array do .map
console.log(pessoas)//esse é o array original sem alteração
//o .map devolve array 
// e o .foreach devolve laços de repetição de acordo com o tanto de dados dentro do array