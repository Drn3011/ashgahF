//definir os valores dos combustiveis
const precoGa = 6.19;
const precoEt = 4.13;
const precoDi = 5.33;

//função

function atualizaValor(){
    let tipo = document.getElementById("combustivel").value;
    console.log(tipo);
    let litros = parseFloat(document.getElementById("litros").value);
    let precoPorLitro;

    switch (tipo) {
        case "gasolina":
            precoPorLitro = precoGa;
            break;
        case "etanol":
            precoPorLitro = precoEt;
            break;
        case "disel":
            precoPorLitro = precoDi;
            break;
    }
    console.log(precoPorLitro);
    calValorAbast(precoPorLitro, litros); // <-- aqui passa litros também
}

let tipoCombustivel = document.getElementById("combustivel");
tipoCombustivel.addEventListener("change", atualizaValor);

function calValorAbast(precoCombustivel, litros) {
    let ValorT = precoCombustivel * litros;
    document.getElementById("resultado").textContent =  'R$: ' + ValorT;
}

let litros = document.getElementById("litros");
litros.addEventListener("input", atualizaValor);

function valorFormatado(valor) {
    return valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  