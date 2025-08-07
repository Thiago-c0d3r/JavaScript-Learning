//SWITCH- é tipo um bloco cheio de condições de uma variável, ideal para identificações
//pois ele trabalha com casos
var produto = "games";
switch(produto){
    case "games"://CASO seja games: faça o comando abaixo
    console.log("aqui estão as buscas relativas a jogos...")
    break;
    case "limpeza"://CASO seja limpeza: faça o comando abaixo
        console.log("aqui estão as buscas relativas à limpeza...")
        break;//esse "break;" serve como um ponto final pra separar cada caso
}
//o switch serve para substituir o uso excessivo de estruturas condicionais