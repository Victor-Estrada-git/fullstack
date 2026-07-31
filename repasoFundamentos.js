// ==============================================
// EJERCICIO 1 - GESTOR DE CONTACTOS
// ==============================================

// Creamos un arreglo con 4 contactos.
// Cada contacto es un objeto con sus propiedades.
const contactos = [

    {
        nombre: "Alejandro",
        telefono: "55 1020 3040",
        email: "alex@gmail.com",
        favorito: true
    },

    {
        nombre: "Carlos",
        telefono: "55 1121 3141",
        email: "carlos@gmail.com",
        favorito: false
    },

    {
        nombre: "Carolina",
        telefono: "55 1222 3242",
        email: "carolina@gmail.com",
        favorito: true
    },

    {
        nombre: "Alexander",
        telefono: "55 1323 3343",
        email: "alexander@gmail.com",
        favorito: true
    }

];


// =====================================================
// a) Filtrar únicamente los contactos favoritos
// =====================================================

// filter() recorre todo el arreglo y devuelve
// un nuevo arreglo con los elementos que cumplen
// la condición.

const favoritos = contactos.filter(contacto => contacto.favorito);

console.log("=== CONTACTOS FAVORITOS ===");
console.log(favoritos);

console.log("\n");


// =====================================================
// b) Buscar un contacto por nombre
// =====================================================

// find() devuelve el PRIMER contacto que encuentre.
// Si no existe, devuelve undefined.
// Con "|| null" hacemos que la función retorne null.

function buscarContacto(nombre) {

    const contacto = contactos.find(
        contacto => contacto.nombre === nombre
    );

    return contacto || null;
}

console.log("=== BUSCAR CONTACTO ===");
console.log(buscarContacto("Alejandro"));

console.log("\n");


// =====================================================
// c) Actualizar el teléfono SIN modificar
// el arreglo original (usando spread)
// =====================================================

function actualizarTelefono(contactos, nombreBuscado, nuevoTelefono) {

    // map() crea un NUEVO arreglo.
    // Si encuentra el contacto indicado,
    // crea un NUEVO objeto con spread.
    // Los demás contactos permanecen iguales.

    const contactosActualizados = contactos.map(contacto => {

        if (contacto.nombre === nombreBuscado) {

            return {

                // Copia todas las propiedades
                ...contacto,

                // Reemplaza únicamente el teléfono
                telefono: nuevoTelefono

            };

        }

        // Si no coincide, devuelve el mismo contacto
        return contacto;

    });

    // Retornamos el nuevo arreglo
    return contactosActualizados;
}

const nuevosContactos = actualizarTelefono(
    contactos,
    "Alejandro",
    "55 9999 9999"
);

console.log("=== CONTACTOS ACTUALIZADOS ===");
console.log(nuevosContactos);

console.log("\n");


// Demostramos que el arreglo original NO cambió.

console.log("=== ARREGLO ORIGINAL ===");
console.log(contactos);

console.log("\n");


// =====================================================
// d) Imprimir todos los contactos usando for...of
// =====================================================

console.log("=== LISTA DE CONTACTOS ===");

// for...of recorre directamente cada elemento
// del arreglo.

for (const contacto of contactos) {

    console.log(`${contacto.nombre} | ${contacto.telefono}`);

}