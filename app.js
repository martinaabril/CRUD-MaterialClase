// Declaración de variables
let listaPrestamos = []
let indiceEdicion = null

const campoNombrePersona = document.getElementById('nombrePersona')
const campoMaterialSeleccionado = document.getElementById('materialSeleccionado')
const botonGuardar = document.getElementById('botonGuardar')
const cuerpoTablaInscripciones = document.getElementById('cuerpoTablaInscripciones')

botonGuardar.addEventListener('click', guardarFormulario)


// FUNCIÓN PRINCIPAL
function guardarFormulario() {

    const nombrePersona = campoNombrePersona.value.trim()
    const materialSeleccionado = campoMaterialSeleccionado.value
    const turnoMarcado = document.querySelector("input[name='turnoPrestamo']:checked")
    const devolucionCheckbox = document.getElementById('devolucionSi')

    if (nombrePersona === "" || materialSeleccionado === "" || !turnoMarcado) {
        alert('Todos los campos obligatorios deben estar completos')
        return
    }

    const nuevoPrestamo = {
        nombre: nombrePersona,
        material: materialSeleccionado,
        turno: turnoMarcado.value,
        devolucion: devolucionCheckbox.checked ? "Sí" : "No"
    }

    if (indiceEdicion === null) {
        listaPrestamos.push(nuevoPrestamo)
    } else {
        listaPrestamos[indiceEdicion] = nuevoPrestamo
        indiceEdicion = null

        botonGuardar.textContent = "Añadir préstamo"
        botonGuardar.classList.remove('btn-warning')
        botonGuardar.classList.add('btn-info')
    }

    limpiarFormulario()
    mostrarPrestamos()
}


// MOSTRAR (READ)
function mostrarPrestamos() {

    cuerpoTablaInscripciones.innerHTML = ""

    if (listaPrestamos.length === 0) {
        cuerpoTablaInscripciones.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">No hay préstamos registrados</td>
            </tr>
        `
        return
    }

    listaPrestamos.forEach((prestamo, indice) => {

        cuerpoTablaInscripciones.innerHTML += `
            <tr class="${prestamo.devolucion === 'Sí' ? 'table-success' : 'table-danger'}">
                <td>${prestamo.nombre}</td>
                <td>${prestamo.material}</td>
                <td>${prestamo.turno}</td>
                <td>${prestamo.devolucion}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editarPrestamo(${indice})">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="borrarPrestamo(${indice})">Borrar</button>
                </td>
            </tr>
        `
    })
}


// EDITAR
function editarPrestamo(indice) {

    const prestamo = listaPrestamos[indice]

    campoNombrePersona.value = prestamo.nombre
    campoMaterialSeleccionado.value = prestamo.material

    const radioTurno = document.querySelector(`input[name="turnoPrestamo"][value="${prestamo.turno}"]`)
    if (radioTurno) radioTurno.checked = true

    document.getElementById('devolucionSi').checked = prestamo.devolucion === "Sí"

    indiceEdicion = indice

    botonGuardar.textContent = 'Guardar cambios'
    botonGuardar.classList.remove('btn-info')
    botonGuardar.classList.add('btn-warning')
}


// BORRAR
function borrarPrestamo(indice) {
    if (confirm("¿Estás seguro de que quieres borrar este préstamo?")) {
        listaPrestamos.splice(indice, 1)
        mostrarPrestamos()
    }
}


// LIMPIAR FORMULARIO
function limpiarFormulario() {

    campoNombrePersona.value = ""
    campoMaterialSeleccionado.value = ""

    document.querySelectorAll("input[name='turnoPrestamo']").forEach(r => r.checked = false)
    document.getElementById('devolucionSi').checked = false

    indiceEdicion = null

    botonGuardar.innerText = "Añadir préstamo"
    botonGuardar.classList.replace("btn-warning", "btn-info")
}


// inicializar vista
mostrarPrestamos()