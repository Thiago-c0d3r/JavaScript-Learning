//FIND serve para encontrar dados dentro do array
//ele só funciona dentro de uma variável
//o find só retorna um dado no console
const names=["thigas","dudu","dida"]
var busca_nome=names.find(function(names,index){ //nessas functions de array os parametros da função são os dados
    if(names==="dudu"){                          //do array e o indice/posição do dado 
        return names;
    }
})
console.log(busca_nome)
