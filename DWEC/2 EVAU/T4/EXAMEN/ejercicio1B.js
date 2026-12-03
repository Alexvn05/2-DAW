// Examen UT4 - DWEC
// Alumno/a: Alejandro Vilches Nájera
// Modelo: B
// Ejercicio 1B

function Impresora(nombre, precioPagina, maxPaginas)
{
    return {
        nombre: nombre,
        precioPagina: precioPagina,
        maxPaginas: maxPaginas,
        trabajos: [],

        registrarTrabajo: function(paginas) {
            registrado = false
            if (paginas > 0 && paginas <= this.maxPaginas)
            {
                this.trabajos.push(paginas)
                registrado = true
            }
            return registrado
        },

        calcularTotalPaginas: function() {
            let suma = 0;
            for (let i = 0; i < this.trabajos.length; i++)
            {
                suma += this.trabajos[i]
            }
            return suma
        },

        calcularCosteTotal: function() {
            paginas = this.calcularTotalPaginas()
            return paginas * this.precioPagina
        }
    }
}

const trabajo = Impresora("Impresora B", 0.2, 80)
console.log(trabajo.registrarTrabajo(50));
console.log(trabajo.registrarTrabajo(120)?"El trabajo se ha resgistrado":"El trabajo no se ha registrado");
console.log(trabajo.nombre);
console.log(trabajo.calcularTotalPaginas());
console.log(trabajo.calcularCosteTotal()); 

