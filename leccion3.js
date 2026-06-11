const calcularDescuento = (precio, descuento) => precio - descuento

const esMayorDeEdad = (edad) => edad >= 18

const calificar = (puntaje) => {
    if (puntaje >= 90) {
        return (`Excelente, tu calificación es: ${puntaje}`)
    } else if (puntaje >= 70 && puntaje <= 89) {
        return (`Aprobado, tu calificación es: ${puntaje}`)
    } else if (puntaje >= 50 && puntaje <= 69) {
        return (`Suficiente, tu calificación es: ${puntaje}`)
    } else if (puntaje < 50) {
        return (`Reprobado, tu calificación es: ${puntaje}`)
    }
}


const primerVenta = calcularDescuento(100, 20)
const primerEdad = esMayorDeEdad(15)
const segundaEdad = esMayorDeEdad(21)
const primerPuntaje = calificar(66)
const segundoPuntaje = calificar(99)

console.log(primerVenta)
console.log(primerEdad)
console.log(primerPuntaje)
console.log(segundaEdad)
console.log(segundoPuntaje)