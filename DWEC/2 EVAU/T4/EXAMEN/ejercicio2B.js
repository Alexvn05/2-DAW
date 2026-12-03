// Examen UT4 - DWEC
// Alumno/a: Alejandro Vilches Nájera
// Modelo: B
// Ejercicio 2B

class Entrada
{
    constructor(precio)
    {
        this.precio = precio
    }

    calcularPrecio()
    {
        return this.precio
    }
}

class EntradaVIP extends Entrada
{
    constructor(precio, recargo)
    {
        super(precio)
        this.recargo = recargo
    }

    calcularPrecio()
    {
        return this.precio * (1+(this.recargo / 100))
    }
}

const entrada = new Entrada(20)
const entradaVip = new EntradaVIP(20, 50)

console.log(entrada.calcularPrecio());
console.log(entradaVip.calcularPrecio());
