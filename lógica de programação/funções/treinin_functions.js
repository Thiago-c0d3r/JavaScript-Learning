function juros_simples(capital,taxa,tempo){
    var juros=capital*taxa*tempo
    console.log("no período de "+tempo+" meses os juros foram R$" + juros+" reais")
}
juros_simples(1000,0.1,5);
/*
 no caso de vc ter um valor q tem q ser fixo na sua função, a exemplo uma taxa fixa de juros,
 vc tira do parenteses da função esse valor fixo, neste caso seria a "taxa", pq os valores q ficam
 no parenteses são variáveis, ou seja valores q podem mudar, para valores fixos q n podem mudar usamos
 constantes, veja no exemplo com valor fixo da taxa em 30%:
 
 function juros_simples(capital,tempo){
    const taxa=0.3
    var juros=capital*taxa*tempo
    console.log("no período de "+tempo+" meses os juros foram R$" + juros+" reais")
}
    */