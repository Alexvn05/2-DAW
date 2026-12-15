// let frutas = ["Melón", "Sandia", "Manzana"]

// let miJson = JSON.stringify(frutas)

// console.log(miJson);
// console.log(typeof miJson);

console.log("****************");

const objeto1 = { color: "azul"}
const objeto2 = { numero: 42}

let resul = Object.assign(objeto1,objeto2)

console.log(typeof resul);
console.log(resul.color);
console.log(resul.numero);

console.log("****************");

let datos = '{"id":1234,"nombre":"zapatillas","numeros":[41,43,45]}'
let zapaDatos = JSON.parse(datos)

const zapatos = {
    existeNumero(n) {
        return this.numeros.indexOf(n)
    }
}

let zaaptillas = Object.assign(zapatos, zapaDatos)
console.log(typeof zaaptillas);
console.log(zaaptillas.existeNumero(43));
console.log(zaaptillas.existeNumero(4id prue));
console.log(zaaptillas.existeNumero(50));



console.log("****************");
