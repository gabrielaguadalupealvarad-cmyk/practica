let numeroUsuario = null


function generar(){
    return Math.floor(Math.random() * 50)
}

function disparadorUsuario(){
    numeroUsuario = generar()
    document.getElementById("marcadorUsuario").innerHTML = numeroUsuario;

}

function disparadorPc(){
    let numeroPc = generar();
    document.getElementById("marcadorPc").innerHTML = numeroPc;

    console.log(numeroUsuario)

    if(numeroUsuario > numeroPc){
        document.getElementById("resultado").innerHTML = "Ganaste";
    } else if(numeroPc > numeroUsuario){
        document.getElementById("resultado").innerHTML = "Perdiste";
    } else {
        document.getElementById("resultado").innerHTML = "Empate";
    }
}