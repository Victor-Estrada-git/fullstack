const puntaje = 45

if (puntaje >= 90) {
    console.log("Excelente")
} else if (puntaje >= 70 && puntaje <= 89) {
    console.log("Aprobado")
} else if (puntaje >= 50 && puntaje <= 69) {
    console.log("Suficiente")
} else if (puntaje < 50) {
    console.log("Reprobado")
}