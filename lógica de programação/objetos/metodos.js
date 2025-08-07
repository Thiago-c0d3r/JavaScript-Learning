const pessoa={
    nome:"tigas",
    idade:18,
    cargo:"full stack",
    saudacao: function(){// o nome da função é o nome do objeto (nesse caso "saudacao")
        console.log("ola eu sou o tigas")
    }
}
pessoa.saudacao();//tem que chamar a funçao dessa forma para ela ser executada

const calculos={
   n1:20,
   n2:10,
    soma:function(){
        var adicao= this.n1+this.n2    //o comando .this serve para usar dados dentro do objeto
        console.log(adicao) //a ideia dele é "eu quero usar oq tem dentro desse contexto ", 
    },                      //no caso no contexto de um objeto
    subtrair:function(){
     var subtrair= this.n1-this.n2
     console.log(subtrair)
    }
}
;

