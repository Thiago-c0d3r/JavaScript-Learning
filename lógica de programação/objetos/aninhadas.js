//objetos com propriedades aninhadas= é um objeto dentro de um objeto
const candidato={
    nome:"tigas",
    idade:18,
    cargo:"fullstack",
    ondeMora:{
        rua:"santos dumont",
        cep:72593073,
        complemento:"perto do balão da coruja"
    }
}
console.log(candidato.ondeMora.cep)