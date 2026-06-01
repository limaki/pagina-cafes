
/* tipos de datos*/

// String -> "" cadena de caracteres 5385ghvhdhg/%(/%/%/) 

// int (integer) -> numeros enteros

// float -> numeros decimales

// boolean (booleano) -> true ! false

// el ; en js es totalmente opcional. Pero es una buena practica usarlo


// variable -> memoria de windows para guardar datos en ella

 // una variable de tipo string

const apellido = "gonzalez" // una variable que no se modifica



let altura = 1.70;

let esVerdadero = true;

let esFalso = false;


// condicionales -> condiciones para la ejecucion del bloque de codigo

// mucha logica, se entrena, se practica, se prende fuego

// lambda o funcion arrow

// si?

// else -> es un default en caso de que todos sean false

// == -> es para si es igual pero no estricto

// === -> 90 no es "90"

// if(edad === 90){
//     console.log('es 90')
// }
// else if(edad === 80){
//     console.log('es 80')
// }
// else if(edad === 70){
//     console.log('es 70')
// }
// else if(edad === 60){
//     console.log('es 60')
// }
// else{
//     console.log('no es 90 ni 80 ni 70 ni 60')
// }

/**  */

let edad = 200000000;
let nombre = "pablo"

//   FALSE           TRUE         --------->    TRUE


//      false         or           true       ---------------->      true
if(edad ==! 70 || edad == 70 && nombre === "pablo"){
    console.log('es mayor o igual a 90')
}
else{
    console.log('es menor a 90')
}

/* if da comienzo a otra condicional */ 
if(nombre === "pablo"){
    console.log('es pablo')
}


// % -> division, nos dara el resto solo

// / -> division, nos dara el cociente solo

// calcula el par de edad

// if(edad % 2 === 0){
//     console.log('es par')
// }
// else{
//     console.log('no es par')
// }

// 2 x 35 = 70

// 71 - 70 = 1(%)

// operaciones de comparacion

/*

=== : igual estricto, exactamente igual!!!
== : igual flojo, no tan estricto
< : menor a
> : mayor a
<= : menor o igual a
>= : mayor o igual a


*/ 

// conectores logicos, son conexiones que se dan en las comparaciones

// and -> && tiene que ser true en las DOS condiciones

// or -> || tiene que ser true en ALGUNA de las condiciones

// not -> !== mientras no sea igual, se cumple





// funciones -> bloques de codigo que ejecutan una accion

// () -> parametro

//(dentro) -> argumento




// function suma(){
//     let suma = 2 + 6;
//     console.log(suma) 
// }

// suma()



// funciones con argumentos        9 - 10 = -1

function resta(a, b){
    let rest = a - b
    console.log("la resta es :", rest) // la coma separa distintos tipos de datos
}

resta(9, 10)



// funcion con retorno -> cuando devolvemos el resultado


function multi(a, b){
    mult = a * b;

    return mult; // devolver/retornar un valor
}

total = multi(6,9)

console.log(total)

// fabrica de helados : elaboro el helado, despues se la doy a la clienta





