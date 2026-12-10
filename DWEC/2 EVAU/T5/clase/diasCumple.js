function dias(d, m, a)
{
    let nac = new Date(a, m-1, d)
    let ahora = new Date()
    let resul = ahora.getTime() - nac.getTime()
    resul = Math.floor(resul / 1000 / 60 / 60 / 24  )
    return resul
}

console.log(dias(28, 12, 2005));
