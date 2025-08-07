//funções tem a memsma utilidade dessas chavinhas aqui --->{}, 
// é um bloco de código q executa oq ta dentro dela
//serve para organização do código, mudanças fáceis de fazer sem precisar mexer em tudo
function nome(){
    console.log("vc ta dentro da sua primeira função")
    console.log("aq vc pode escrever diversos códigos e ser feliz")
    console.log("é como se fosse um tópico dos teus códigos")
    console.log("agora q vc aprendeu isso nunca mais vai precisar ficar fznd um monte de arquivo pra codar cada assunto")
    console.log("ah e qnd terminar sua função, caso queira mostrá-la no console, vc precisa escrever o nome da função e ();")
}
//"nome();" <----com isso aqui vc chama a função, se vc n chamar ela, ela n vai aparecer no console
function escola(nome,nota1,nota2){
var media= (nota1+nota2)/2
if(media>=5){
    console.log(nome+" foi aprovado")
}else{
    console.log (nome+" foi reprovado")
    return
}
}
escola("thiago",0,10); //quando for chamar a função para exibir no console, lembre-se de colocar os valores no parenteses
//esses parenteses são ótimos pq vc pode executar mudanças no código de forma bem rápida, sem ter q mudar o código inteiro



// O comando return serve para encerrar a função ou atribuir algum valor dentro da função sem usar comandos de variável