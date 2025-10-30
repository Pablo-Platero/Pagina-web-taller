document.addEventListener('DOMContentLoaded', function() {
    let botonActualizarVehiculo = document.getElementById("btnActualizarVehiculo");
    let Placa = document.getElementById("Placa");
    let Modelo = document.getElementById("Modelo");
    let Color = document.getElementById("Color");
    let Ruedas = document.getElementById("Ruedas");
    let Combustible = document.getElementById("Combustible");
    let Cylindraje = document.getElementById("Cilindraje");
    let Cliente = document.getElementById("clientId");

    botonActualizarVehiculo.addEventListener("click", function() {
        let cabecera = new Headers();
        cabecera.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "Placa_n": Placa.value,
            "Modelo_n": Modelo.value,
            "Color_n": Color.value,
            "Ruedas_n": Ruedas.value,
            "Combustible_n": Combustible.value,
            "Cylindraje_n": Cylindraje.value,
            "cedulaCliente_n": Cliente.value

        });

        const requestOptions = {
            method: "POST",
            headers: cabecera,
            body: raw
        };

        fetch("http://localhost:3000/ActualizarVehiculo", requestOptions)
            .then(response => response.json())
            .then(response => {
                if(response.data){
                    alert(response.data);
                    Placa.value="";
                    Modelo.value="";
                    Color.value="";
                    Ruedas.value="";
                    Combustible.value="";
                    Cylindraje.value="";
                    Cliente.value="";
                }
                else{
                    alert(response.estado);
                    Placa.value="";
                    Modelo.value="";
                    Color.value="";
                    Ruedas.value="";
                    Combustible.value="";
                    Cylindraje.value="";
                    Cliente.value="";
                }

                MostrarVehiculos();
                
            })
            .catch(error => console.log("Ocurrió un error: " + error));
    });
})