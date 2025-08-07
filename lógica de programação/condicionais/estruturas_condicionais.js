//1- (if) vai significar "se" 
var idade = 17;

if(idade>=18)//---->se a idade for maior ou igual a 18:
{
console.log("você é maior de idade")
console.log("voce está desempregado")
}
//dentro dessas chavinhas ({}) aparece oq vai ser executado se a idade for maior ou igual a 18
//essas chavinhas funcionam como uma caixinha de código do comando if
if(idade<18){
    console.log("você é menor de idade")
    console.log("você não tem contas para pagar haha")
}
//vc concorda que a idade só vai ser menor de 18 SE NÃO for maior que 18?
//sim né, dessa forma fazer essa segunda estrutura ai acima é inútil
//pois existe uma variável que já opera com essa ideia de SE NÃO e é o "else" , veja abaixo
var valor = 20;
if(valor>=150){//se o valor for maior ou igual a 150
    console.log("tá caro demais")
}else if (valor<=20){//se não
    console.log("tá meio suspeito esse valor")
}else{
    console.log("preço tá bacana")
}
//o "else" nunca vem separado, sempre tem que ter um "if" antes

/*
tem também uma variação do "else" q é o "else if", diferente do "else" q só trabalha com a condição inicial 
n sendo atendida, o "else if" trabalha com a condição inicial n sendo atendida e dando
uma condição mais específica, como se fosse um "se não se"
*/
//o else if pode ser usado combinado com else
//para colocar duas condições para serem atendidas é só colocar o operador lógico 'e' (&&), 
