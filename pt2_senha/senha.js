// verificador de senhas

function compararSenha(){
    
let senha1 = document.getElementById("senha1").value;
let senha2 = document.getElementById("senha2").value;


let mensagem = document.getElementById("mensagem");

    if(senha1 == "" || senha2 === "" ){
     mensagem.innerText = "Você não sabe que tem que preencher as duas senhas igual???🤦‍♂️";
     mensagem.style.color = "red";
    }
    else if (senha1 === senha2){
         mensagem.innerText = "Parabéns, você não é uma mula completa!!!😁🤩";
        mensagem.style.color = "lime";
    }
    else{
        mensagem.innerText = "Como que isso é possível vey, não é igual sua mula🤦‍♂️";
        mensagem.style.color = "aqua";
    }
}