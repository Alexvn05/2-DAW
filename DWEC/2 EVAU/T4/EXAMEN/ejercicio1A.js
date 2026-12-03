// Examen UT4 - DWEC
// Alumno/a: Alejandro Vilches Nájera
// Modelo: B
// Ejercicio 1A

const trabajo = new Object()
trabajo.nombre = "Impresora A"
trabajo.precioPagina = 0.1
trabajo.maxPaginas = 100
trabajo.trabajos = []

trabajo.registrarTrabajo = function(paginas) {
    registrado = false
    if (paginas > 0 && paginas <= this.maxPaginas)
    {
        this.trabajos.push(paginas)
        registrado = true
    }
    return registrado
}

trabajo.calcularTotalPaginas = function() {
    let suma = 0;
    for (let i = 0; i < this.trabajos.length; i++)
    {
        suma += this.trabajos[i]
    }
    return suma
}

trabajo.calcularCosteTotal = function() {
    paginas = this.calcularTotalPaginas()
    return paginas * this.precioPagina
}

console.log(trabajo.registrarTrabajo(50));
console.log(trabajo.registrarTrabajo(120)?"El trabajo se ha resgistrado":"El trabajo no se ha registrado");
console.log(trabajo.nombre);
console.log(trabajo.calcularTotalPaginas());
console.log(trabajo.calcularCosteTotal());




/* PRUEBA 
console.log(trabajo.nombre);
console.log(trabajo.registrarTrabajo(60));
console.log(trabajo.registrarTrabajo(60));
console.log(trabajo.registrarTrabajo(160));

console.log(trabajo.calcularTotalPaginas());
console.log(trabajo.calcularCosteTotal());

*/