/*o comando ".splice" serve para deletar um determinado numero de dados a partir de um indice específico,
podendo tb acrescentar algum dado no lugar q ele deletou
*/
const numeros= [1,2,3]
numeros.splice(0,1,"eu tirei o 1")
/*vamos entender a estrutura do parenteses desse comando
(x,1,1)=o x representa o index(indice), a posição q vc quer começar a operar o comando
(1,x,1)=o x representa a quantidade de dados que vc quer deletar a partir da posição/index q vc escolheu
(1,1,x)=o x representa o dado(q pode ser qlqr tipo de dado) q vc quer colocar 
no índice q vc escolheu(esse é opcional)
*/
console.log(numeros)
const nomes=["titi","vava","manu"]
nomes.splice(2,null,"tonho")
console.log(nomes)

