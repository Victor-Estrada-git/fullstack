const productos = [
    { nombre: "iphone 15", precio: 17000, disponible: true },
    { nombre: "iphone 16", precio: 20000, disponible: false },
    { nombre: "iphone 17", precio: 35000, disponible: false },
    { nombre: "xiaomi 17", precio: 25000, disponible: true }
]

console.log(productos[0].nombre)
console.log(productos[0].precio)

const productosDisponibles = productos.filter((disponibles) => disponibles.disponible === true)
console.log(productosDisponibles)

const productosDescripcion = productos.map((descripciones) => `Producto:  ${descripciones.nombre}  - $${descripciones.precio}`)

console.log(productosDescripcion)

const aplicarDescuento = (productos, descuento) => {
    return productos.map((productoDes) => ({
        ...productoDes,
        precio: productoDes.precio - descuento
    }))
}

const productoDes = aplicarDescuento(productos, 1500)
console.log(productoDes)