//da pra montar um array com vários objetos veja
const processo_seltivo=[
    {nome:"tigas",
     idade:18,
     cargo:"fullstack"
    },

    {nome:"dudu",
     idade:18,
     cargo:"nutricionista"
    },

    {nome:"lele",
    idade:18,
    cargo:"nutricionista"
    }
]
//console.log(processo_seltivo)<---exibir tudao
//console.log(processo_seltivo[1])<----aq vc escolhe oq quer exibir
processo_seltivo.forEach(
    function(processo_seltivo) {
     console.log("aluno(a): "+processo_seltivo.nome)  
     console.log("cargo atual: "+processo_seltivo.cargo)
     console.log("==============================") 
    }
) //da pra usar o .foreach pra q vai executar com todos os dados do array,
  //e nesse caso ele vai  executar com todos as propriedades dos objetos dentro do array
