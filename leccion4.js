const estudiantes = ["Alejandro", "Jazmin", "Citlaly", "Mario", "Violette"]
console.log(estudiantes[0])
console.log(estudiantes[4])
console.log(estudiantes.length)

estudiantes.push("Axel")

const estudiantesSaludo = estudiantes.map((estudiante) => `Hola, ${estudiante}!`)
console.log(estudiantesSaludo)

const estudiantesCincoLetras = estudiantes.filter((estudiante) => estudiante.length === 5)

console.log(estudiantesCincoLetras)