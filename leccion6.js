const productos = [
    { nombre: "iphone 15", precio: 17000, disponible: true },
    { nombre: "iphone 16", precio: 20000, disponible: false },
    { nombre: "iphone 17", precio: 35000, disponible: false },
    { nombre: "xiaomi 17", precio: 25000, disponible: true }
]

for (const disponibles of productos) {
    if (disponibles.disponible === true) {
        console.log(disponibles)
    }
}

for (let i = 0; i < productos.length; i++) {
    console.log(`${i+1}. ${productos[i].nombre} - $${productos[i].precio}`)
}

let numeroProducto = 0
let totalCompra = 0
let restante = 50000
let tope = 50000

while (numeroProducto < productos.length && productos[numeroProducto].precio <= restante) {
    if (totalCompra <= restante) {
        console.log(`Se agrego: ${productos[numeroProducto].nombre}`)
        totalCompra += productos[numeroProducto].precio
    }
    restante = tope - totalCompra
    console.log(`restante: ${restante}`)
    numeroProducto++
}