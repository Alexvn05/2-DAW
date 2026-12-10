const numeros = [4, 9, 2, 7];
console.log(Math.max(...numeros)); // 9
console.log(Math.min(...numeros)); // 2 

const dado = Math.floor(Math.random() * 6) + 1;
console.log(dado); // Entero entre 1 y 6 

function dameAleatorio(a, b)
{
    if (a < b)
    {
        return Math.floor(Math.random() * (b - a + 1)) + a
    }
    else if (a > b)
    {
        return Math.floor(Math.random() * (a - b + 1)) + b

    }
}

console.log(dameAleatorio(6, 4));


