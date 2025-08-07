//OPERADORES DE COMPARÇÃO
// 1-"=="" serve para comparar dados iguais dentro das variáveis
//exemplo:
var valor1 = 20
var valor2 = "20"
console.log(valor1==valor2)//--->se forem iguais vai aparecer "true" na saída e se n for aparece "false"

//1.1-"===" além de comparar dados iguais, ele tb compara se os tipos de dados são iguais

console.log(valor1===valor2)/*---> considerandoa variável acima vai aparecer false, 
pq os dados são iguais mas o seu tipo n,
pois um é number e o outro é string, respectivamente.
*/

//2-usamos "!=" para compararmos se os dados dentro de variáveis são diferentes ou n,
//no caso da variavel feita acima, aparecerá false pq os dados são iguais
console.log(valor1!=valor2)
/*
2.1-quando usamos "!==" ele compara só se os tipos de dados são diferentes, 
no caso da variável feita acima aparecerá true, pq ele só está comparando
os tipos de dados
*/
console.log(valor1!==valor2)

var valor3 = 20;
var valor4 = 10;
//3-Maior(>) usamos ">" para comparar se o dado de uma variável é maior doq otro
console.log(valor3 > valor4)
//3.1-maior ou igual(>=)
console.log(valor3 >= valor4)

//4-Menor(<) usamos "<" para comparar se o dado de uma variável é menor doq otro
console.log(valor4 < valor3)
//4.1-menor ou igual(<=)
console.log(valor4 <= valor3)