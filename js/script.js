let porcentagem;
let nomeServico;
let valorConta = ;
let qualidade = ;
 //1= excelente, 2= ótimo, 3= bom, 4= ruim

 if(qualidade == 1){
    porcentagem = 10;
    nomeServico = "Excelente"; }
else if(qualidade == 2){
    porcentagem = 8;
    nomeServico = "Ótimo"; }
else if(qualidade == 3){
    porcentagem = 5;
    nomeServico = "Bom";}
else{
    porcentagem = 2;
    nomeServico = "Ruim";}

let valorGorjeta = valorConta * porcentagem / 100;
let valorTotal = valorConta + valorGorjeta;

document.getElementById("conta").textContent =
"R$ " + valorConta;
document.getElementById("servico").textContent =
nomeServico + " - " + porcentagem + "%";
document.getElementById("gorjeta").textContent =
"R$ " + valorGorjeta;
document.getElementById("total").textContent =
"R$ " + valorTotal;
