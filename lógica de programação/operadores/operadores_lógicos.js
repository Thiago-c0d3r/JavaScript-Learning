//OPERADOR LÓGICO AND (&&)
/*
o "&&" é usado entre variáveis e ele vai emitir 'true' se as duas variáveis entre ele forem 'true',
caso contrário, ele vai emitir false
//ou seja, variáveis do tipo boolean (true or false)
*/
var onibus = true;
var carro = true;
console.log(onibus && carro)

//OPERADOR LÓGICO OU (||)
/*
o "||", diferente do "and", ele emite o 'true' precisando q apenas uma das duas 
variáveis q estão entre ele forem 'true', mas se as duas estiverem 'true' ele tb vai emitir o 'true'
*/
console.log(onibus || carro)

//OPERADOR LÓGICO NOT (!)
/*
o "!" inverte os valores das variáveis boolean, por exemplo:
se a variável for falsa(false), ela vira verdadeira(true)
se ela for verdadeira(true), ela vira falsa(false)
*/
console.log(!onibus)//nesse caso a variável veio falsa, pq a variavel onibus é "true"

//COMO CONVERTER VARIÁVEIS PARA O TIPO BOOLEAN?
//vc vai usar o "!!"
/*
vai aparecer 'true' se tiver algum dado dentro da variável
se tiver 'null' dentro da variável vai aparecer 'false'
ou se tiver "0" dentro da variável tb vai aparecer 'false'
*/
var valor = 10
console.log(!!valor)
