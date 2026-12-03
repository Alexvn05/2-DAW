// Examen UT4 - DWEC
// Alumno/a: Alejandro Vilches Nájera
// Modelo: B
// Ejercicio 2A

function crearEntrada() {
    let precio = 20

    return {

        establecerPrecio(valor) {
            precio = valor
        },

        obtenerPrecio()
        {
            return precio
        }
    }
}

const entrada = crearEntrada()
console.log(entrada.obtenerPrecio());
entrada.establecerPrecio(40)
console.log(entrada.obtenerPrecio());



