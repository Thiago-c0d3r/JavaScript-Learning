  // as barras servem para fazer anotações dentro do codigo
  /*
a barra junto com o asterisco permite fzr quebra de linhas nas anotações, ou seja, escrever em mais de uma 
linha
  */
 var nota1 = 6;
 var nota2 = 7;
 var nome = "Matheus";
  
 //o comando var é usado para criar variáveis
 //o comando let tb pode ser usado para isso
 //variáveis armazenam informações, como se fosse uma caixinha
 //variáveis sempre tem que ter ponto e vírgula(;) no final
 var media = (nota1 + nota2) / 2;
 var resultado = "sua média é" + ' ' + media;
 console.log(resultado)
 // o comando console.log serve para exiber a saída(resultado) no console de alguma variável
 /*
  pra colocar um textinho bonitinho ao invés de só numero, 
  basta criar uma variável e abrir aspas para colocar o textinho, 
  aí pra exibir é só usar o comando console.log com a variável q tem o textinho bonitinho
 */
//ABAIXO VOU UTILIZAR UM EXEMPLO
// considere um conversor de graus celsius para graus kelvin
var celsius = 30;
var conversao = 'em kelvins a sua temperatura é' + ' ' + (celsius + 273);
console.log(conversao)
/*
para fazer calculos sempre utilize os parenteses pois a máquina é burra,
se não ela vai fazer por exemplo: 1+1=11;
*/