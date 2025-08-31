const contaInput = document.getElementById("conta")
const gorjetaInput = document.getElementById("gorjeta")
const totalSpan = document.getElementById("total")
const btnCalcular = document.getElementById("calcular")

function calcularTotal(){
    const contaValue = parseFloat(contaInput.value);
    const gorjetaValue = parseFloat(gorjetaInput.value);
    const totalValue = contaValue *(1 + gorjetaValue / 100);
    totalSpan.innerText = totalValue.toFixed(2);
}
btnCalcular.addEventListener("click", calcularTotal);