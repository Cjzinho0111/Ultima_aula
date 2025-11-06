let mensagem = document.getElementById ("resultado")

function paraCalcular(){
    let valor1 = Number(document.getElementById ("valor1").value)
    let valor2 = Number(document.getElementById ("valor2").value)

    mensagem.innerHTML = `A sua resposta é ${valor1 + valor2}`
}