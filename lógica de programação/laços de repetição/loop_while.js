//WHILE- nele a repetição ocorre enquanto uma condição for verdadeira
//veja abaixo
var valor=1;
while (valor<=3){//enquanto "valor" for menor ou igual a 10, tudo q tem dentro dessas chavinha vai se repetir
console.log("valor atual: "+ valor)
valor++;//esse comando vai fzr o valor ir aumentando de 1 em 1, 
// pq se o valor n aumentasse o código ia se repetir infinitamente
}



//DO WHILE- nele a condição só é verificada dps da execução do bloco de código({})
var informaçoes=0;
do{
    console.log("analisado")
    informaçoes++;
}while(informaçoes<=2);
    //perceba q o comando "while" só aparece no final, 
    // já q a condição só vai ser verificada no final de cada execução do bloco de códigos({})