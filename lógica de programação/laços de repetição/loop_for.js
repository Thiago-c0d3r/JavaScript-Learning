//FOR- é um laço de repetição usado quando vc sabe quantas vezes irá repetir um bloco de código({})
//  a variável dentro do parêntese é o valor onde começa a sequência do código
//dentro do parêntese tb tem o limite dessa variável(voltas<=10) ou seja, a variável vai até 10
//dentro do parêntese tb tem de quanto em quanto vai ser a sequência do laço de repetição(no caso abaixo de 1 em 1)
console.log("vc já deu 1 volta")
for(var corrida=2; corrida<=10;corrida++){
    console.log("vc já deu "+corrida+" voltas")
}
//vc pode usar o "for" criando uma variável antes para definir o tanto de repetições
const voltas=20;
var vitorias=10;
for(var laps=11;laps<=voltas;laps++){
    console.log("vc já deu "+ laps+" voltas")
    vitorias=vitorias+5//isso aq vai se repetir 10 vezes, ou seja, vai somar o 5 dez vezes
}
console.log("vc tem um total de "+vitorias+" vitórias")
//o nº de repetições q são definidas no comando "for" é o nº de repetições dos comandos dentro das chavinhas({})