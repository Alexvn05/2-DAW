let ahora = new Date()
// console.log(ahora);

let diaMes = ahora.getDate()
let diaSem = ahora.getDay()
let mesAño = ahora.getMonth() + 1
let año = ahora.getFullYear()

function dameDiaSemana(diaSem)
{
    let diaSemana = ["Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"]
    if ((diaSem >= 0) && (diaSem <= 6))
    {
        return diaSemana[diaSem]
    }
    else
    {
        return "Error"
    }
}

/*
let diaSemana = ""
switch (diaSem) {
    case 1:
        diaSemana = "Lunes";
        break;
    case 2:
        diaSemana = "Martes";
        break;
    case 3:
        diaSemana = "Miércoles";
        break;
    case 4:
        diaSemana = "Jueves";
        break;
    case 5:
        diaSemana = "Viernes";
        break;
    case 6:
        diaSemana = "Sábado";
        break;
    case 0:
        diaSemana = "Domingo";
        break;
    default:
        diaSemana = "Día no válido";
        break;
}*/

switch (mesAño) {
    case 1:
        mes = "Enero";
        break;
    case 2:
        mes = "Febrero";
        break;
    case 3:
        mes = "Marzo";
        break;
    case 4:
        mes = "Abril";
        break;
    case 5:
        mes = "Mayo";
        break;
    case 6:
        mes = "Junio";
        break;
    case 7:
        mes = "Julio";
        break;
    case 8:
        mes = "Agosto";
        break;
    case 9:
        mes = "Septiembre";
        break;
    case 10:
        mes = "Octubre";
        break;
    case 11:
        mes = "Noviembre";
        break;
    case 12:
        mes = "Diciembre";
        break;
    default:
        mes = "Mes no válido";
        break;
}


console.log("Hoy es "+dameDiaSemana(diaSem)+" "+diaMes+" de "+mes+" de "+año);

