let numeroGenerado = 0;
let intentos = 1;
let listaNumerosSorteados=[ ];
let numeroMaximo = 15;
let maximoIntentos= 6;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}



function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if (numeroDeUsuario === numeroGenerado) {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acertó.
        if (numeroDeUsuario > numeroGenerado) {
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
// Verificar si se alcanzó el máximo de intentos
        if ( intentos > maximoIntentos){
             asignarTextoElemento('p',`¡Perdiste!,llegaste al máximo de ${maximoIntentos} intentos. El número secreto era ${numeroGenerado}`);
             document.getElementById('reiniciar').removeAttribute('disabled');
        }


        limpiarCaja();
    }
    return;
}

  

          
 
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*15)+1;

    console.log (numeroGenerado);
    console.log (listaNumerosSorteados);

    // ¿Ya sorteamos todos los número?
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento ('p', 'Ya se sortearon todos los números posibles')

    } else{
    //Si el número generado esta incluido en la lista, se debe generar otro
    if(listaNumerosSorteados.includes (numeroGenerado)) {
    return generarNumeroSecreto ()
    } else {
    listaNumerosSorteados.push (numeroGenerado);
    return numeroGenerado;
}
}
}

function condicionesIniciales() {
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroGenerado = generarNumeroSecreto();
    intentos = 1;
    console.log(numeroGenerado);
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números 
    //Generar el número aleatorio
    //Inicializar el número intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    
}

condicionesIniciales();

