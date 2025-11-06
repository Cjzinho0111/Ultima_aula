// 

let mudou = false;

function mudarCor(){
    if (mudou == false ){
        document.body.style.backgroundColor = "aqua";
        mudou = true; // Agora mudou a cor;
    }
    else{
        document.body.style.backgroundColor = "white";
        mudou = false; // Agora mudou a cor;
    }

}