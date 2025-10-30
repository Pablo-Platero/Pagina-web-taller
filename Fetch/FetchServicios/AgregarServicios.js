document.addEventListener('DOMContentLoaded', function() {
    let botonAgregar = document.getElementById("btnAgregarServicio");
    let idServicio = document.getElementById("IdServicio");
    let nombreServicio = document.getElementById("NombreServicio");
    let especialidadServicio = document.getElementById("EspecialidadServicio");
    let precioServicio = document.getElementById("PrecioServicio");
    let tbody = document.querySelector("#results-table-body"); // Asegúrate de definir tbody

    botonAgregar.addEventListener("click", function() {
        
        if (!idServicio.value || !nombreServicio.value || !especialidadServicio.value || !precioServicio.value) {
            alert("Por favor, completa todos los campos.");
            return;
        }

        let cabecera = new Headers();
        cabecera.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "IDServicios_p": idServicio.value,
            "NombreServicios_p": nombreServicio.value,
            "IDEspecialidad_p": especialidadServicio.value,
            "Precio_p": precioServicio.value
        });

        const requestOptions = {
            method: "POST",
            headers: cabecera,
            body: raw
        };

        fetch("http://localhost:3000/AgregarServicio", requestOptions)
            .then(response => response.json())
            .then(response => {
                console.log(response);
               if(response.estado){
                alert("Agregado exitosamente");
                idServicio.value = "";
                nombreServicio.value = "";
                especialidadServicio.value = "";
                precioServicio.value = "";
                MostrarServicios();

               }
               else{
                alert(response.data);
                idServicio.value = "";
                nombreServicio.value = "";
                especialidadServicio.value = "";
                precioServicio.value = "";
               }
               
            })
            .catch(error => alert("Ocurrió un error: " + error));
    });
});