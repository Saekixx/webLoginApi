import { registrar } from "../loginService.js";

document.getElementById("form-registro").addEventListener("submit", async function(event) {
    event.preventDefault();

    const formData = new FormData(this);
    
    const data = {
        Nombre: formData.get("nombre"),
        Apellido: formData.get("apellido"),
        Dni: formData.get("dni"),
        Email: formData.get("email"),
        Contrasenia: formData.get("contrasenia")
    };

    try {
        await registrar(data); 
        window.location.href = "Inicio.html";
    } catch (error) {
        console.error("Error al registrar:", error);
        alert("Hubo un error en el registro");
    }
});