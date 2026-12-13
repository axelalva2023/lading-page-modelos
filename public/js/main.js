const etiquetaParrafo = document.getElementById("parrafo")
const boton = document.getElementById("botonModo")
const form = document.getElementById("formulario")
const inputNombre = document.getElementById("nombre")
const inputApellido = document.getElementById("apellido")
const inputCorreo = document.getElementById("correo")
const inputProducto = document.getElementById("producto")

let texto = "Bievenidos!!!"
let contador = 0

setInterval(() =>{
    if(texto.length > contador){
        etiquetaParrafo.innerText += texto[contador]
        contador += 1
    }else{
        etiquetaParrafo.innerText = ""
        contador = 0
    }
}, 300)

boton.addEventListener("click", (e) => {
    e.preventDefault()
    form.classList.toggle("modo-oscuro")
    if(form.classList.contains("modo-oscuro")){
        boton.value = "Modo claro"
    }else{
        boton.value = "Modo oscuro"
    }
})



form.addEventListener("submit", (e) =>{
    e.preventDefault()
    const datos = {
    nombre: inputNombre.value,
    apellido: inputApellido.value,
    correo: inputCorreo.value,
    producto: inputProducto.value
}
    fetch("https://lading-page-modelos.onrender.com/formulario", {
        method: "POST",
        headers:{
                "Content-Type": "application/json"
            },
        body: JSON.stringify(datos)
    })

    form.reset()
})