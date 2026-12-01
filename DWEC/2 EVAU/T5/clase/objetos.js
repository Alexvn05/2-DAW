const archivos = [
    "informe.pdf", "FOTO.jpg", "manual.PDF",
    "index.html", "logo.png", "pdf.txt"
]

function buscarArchivos(extension) {
    let nombre = "";
    let lower = "";
    for (let i = 0; i < archivos.length; i++)
    {
        nombre = archivos[i];
        lower = nombre.toLowerCase()
        if (lower.endsWith(extension.toLowerCase()))
        {
            console.log(nombre);
            
        }
    }
}

buscarArchivos("pdf")
buscarArchivos(".JPG")

