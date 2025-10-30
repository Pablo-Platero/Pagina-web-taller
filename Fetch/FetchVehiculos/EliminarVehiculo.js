let btnEliminarVehiculo = document.getElementById("btnEliminarVehiculo");
let PlacaEliminar = document.getElementById("PlacaEliminar");

btnEliminarVehiculo.addEventListener("click", function() {
    
    const placa = PlacaEliminar.value.trim();

    // Verificar que el campo de placa no esté vacío
    if (placa === "") {
        alert("Por favor, ingrese una placa de vehículo.");
        return;
    }

    
    const confirmacion = confirm(`¿Está seguro de eliminar el vehículo con la placa ${placa}?`);
    
    if (confirmacion) {
        
        let cabecera = new Headers();
        cabecera.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "Placa_p": placa
        });

        const requestOptions = {
            method: "POST",
            headers: cabecera,
            body: raw
        };

        fetch("http://localhost:3000/EliminarVehiculo", requestOptions)
            .then(response => response.json())
            .then(response => {
                if(response.data){
                    alert(response.data);
                    PlacaEliminar.value = "";
                }
                else{
                    alert(response.estado);
                    PlacaEliminar.value = "";
                }

                MostrarVehiculos();
              
            })
            .catch(error => console.log("Ocurrió un error: " + error));
    } else {
        // Si el usuario cancela no hacer nada
        console.log("Eliminación cancelada");
    }
});