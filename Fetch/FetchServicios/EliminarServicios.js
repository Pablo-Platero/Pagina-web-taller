let botonEliminar = document.getElementById("btnEliminarServicio");
let IdEliminar = document.getElementById("IdEliminar");

botonEliminar.addEventListener("click", function() {
   
    const idServicio = IdEliminar.value.trim();

    // Verificar que el campo de ID del servicio no esté vacío
    if (idServicio === "") {
        alert("Por favor, ingrese un ID de servicio.");
        return;
    }

    
    const confirmacion = confirm(`¿Está seguro de eliminar el servicio con el ID ${idServicio}?`);
    
    if (confirmacion) {
      
        let cabecera = new Headers();
        cabecera.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "IDServicio_p": idServicio
        });

        const requestOptions = {
            method: "POST",
            headers: cabecera,
            body: raw
        };

        fetch("http://localhost:3000/EliminarServicio", requestOptions)
            .then(response => response.json())
            .then(response => {
                if(response.data){
                    alert(response.data);
                    IdEliminar.value="";
                }
                else{
                    alert(response.estado);
                    IdEliminar.value="";
                }

                MostrarServicios();
               
            })
            .catch(error => console.log("Ocurrió un error: " + error));
    } else {
        // Si el usuario cancela no hacer nada
        console.log("Eliminación cancelada");
    }
});