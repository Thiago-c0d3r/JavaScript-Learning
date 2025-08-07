const caras= [
    {nome:"thigas",sexualidade:"hetero",idade:18},

{nome:'sams',sexualidade:"gay",
    idade: 18},

    {nome:"sohjun",sexualidade:"gay",idade:18}
]
//array com objetos
const gays= caras.filter(c=> c.sexualidade=="gay"); //variável com valores filtrados, essa variável tem uma array dentro, a letra usada de abreviação é sempre a inicial da variável principal, nesse caso Caras

gays.forEach(c=>{
    console.log(c.nome+ " é gay!")
})//o foreach analisa o array q ta dentro da variavel gay
