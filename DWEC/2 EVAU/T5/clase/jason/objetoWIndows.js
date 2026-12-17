console.log("Objeto windows");
console.log(window.innerWidth + " - " + window.innerHeight);
console.log(window.screenX + " - " + window.screenY);
console.log(window.scrollX + " - " + window.scrollY);

function desplazaSearch(x, y)
{
    window.scrollTo(x, y)
}


function moverVentana(x, y)
{
    window.moveTo(x, y)
}

async function portaPapeles()
{
    let resul = await navigator.clipboard.readText()

    alert(resul)
}

console.log("------------------");
console.log(location.href);
console.log(location.protocol);
console.log(location.host);
console.log(location.hostname);
console.log(location.port);
console.log(location.pathname);
console.log(location.search);
console.log(location.hash);
console.log(location.origin);

function cargaPagina()
{
    location.assign("pag1.html")
}