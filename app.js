let numeroSecreto = 0;
let intentos = 0;
let listaNumeros = [];
let numeroMaximo = 10;


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificacionNumero() {
    let numeroUsuarioValor = parseInt(document.getElementById('numeroUsuario').value); 

    if(numeroSecreto === numeroUsuarioValor) {
        asignarTextoElemento('p',`Acertaste el numero en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}!!`);
        document.querySelector('#reiniciar').removeAttribute('disabled');
    } else {
        //Cuando usuario falla
        if(numeroSecreto > numeroUsuarioValor) {
            asignarTextoElemento('p','El numero secreto es mayor');
        } else {
            asignarTextoElemento('p','El numero secreto es menor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#numeroUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()* numeroMaximo) + 1;

// si ya se jugo el numero maximo
if (listaNumeros.length == numeroMaximo) {
 asignarTextoElemento('p',`Ya se sortearon todos los numeros posibles`);
} else {
        if (listaNumeros.includes(numeroGenerado)) {
                return generarNumeroSecreto();
                } else {
                listaNumeros.push(numeroGenerado);
                return numeroGenerado;
                }
        }
}
function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del numero secreto!');
    asignarTextoElemento('p',`Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    console.log(numeroSecreto);
}

function nuevoJuego() {
    //limpiar caja
    limpiarCaja();
    //cambiar textos iniciales
    //generar un nuevo numero secreto 
    //reiniciar intentos
    condicionesIniciales();
    //desactivar boton nuevo juego 
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    console.log(listaNumeros);
}

condicionesIniciales();


