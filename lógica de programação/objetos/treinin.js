const buycar=
    [
    {nome:"shampoo", preco:20},

    {nome:"arroz", preco:20},

    {nome:"cafe", preco:10}
    ]

    var total=0;
buycar.forEach(function(produtos){
total=produtos.preco+total;
}
    );
    console.log(total)


