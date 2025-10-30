document.addEventListener('DOMContentLoaded', function() {
    let botonActualizar = document.getElementById("btnActualizarServicio");
    let idServicio = document.getElementById("IdServicio");
    let nombreServicio = document.getElementById("NombreServicio");
    let especialidadServicio = document.getElementById("EspecialidadServicio");
    let precioServicio = document.getElementById("PrecioServicio");

    botonActualizar.addEventListener("click", function() {
        let cabecera = new Headers();
        cabecera.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "IDServicios_n": idServicio.value,
            "NombreServicios_n": nombreServicio.value,
            "IDEspecialidad_n": especialidadServicio.value,
            "Precio_n": precioServicio.value
        });

        const requestOptions = {
            method: "POST",
            headers: cabecera,
            body: raw
        };

        fetch("http://localhost:3000/ActualizarServicio", requestOptions)
            .then(response => response.json())
            .then(response => {
                if(response.data){
                    alert(response.data);
                    idServicio.value="";
                    nombreServicio.value="";
                    especialidadServicio.value="";
                    precioServicio.value="";
                }
                else{
                    alert(response.estado);
                    IdEliminar.value="";
                    idServicio.value="";
                    nombreServicio.value="";
                    especialidadServicio.value="";
                    precioServicio.value="";
                }

                MostrarServicios();
            })
            .catch(error => console.log("Ocurrió un error: " + error));
    });
})


