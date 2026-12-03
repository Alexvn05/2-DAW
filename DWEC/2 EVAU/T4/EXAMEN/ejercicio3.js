// Examen UT4 - DWEC
// Alumno/a: Alejandro Vilches Nájera
// Modelo: B
// Ejercicio 3

class Configuracion {
    static instacia = null

    constructor()
    {
        if (Configuracion.instacia !== null)
        {
            return Configuracion.instacia
        }

        this.idioma = "es"
        this.tema = "claro"

        Configuracion.instacia = this
    }

    establecerIdioma(idioma)
    {
        this.idioma = idioma
    }

    establecerTema(tema)
    {
        this.tema = tema
    }
}

const conf1 = new Configuracion()
const conf2 = new Configuracion()

conf1.establecerIdioma("en");
conf2.establecerTema("Oscuro")

console.log(conf1.idioma);
console.log(conf1.tema);

console.log(conf1 === conf2);




