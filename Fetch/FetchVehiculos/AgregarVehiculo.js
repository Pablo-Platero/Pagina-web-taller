document.addEventListener('DOMContentLoaded', function() {
    let botonAgregarVehiculo = document.getElementById("btnAgregarVehiculo");
    let Placa = document.getElementById("Placa");
    let Modelo = document.getElementById("Modelo");
    let Color = document.getElementById("Color");
    let Ruedas = document.getElementById("Ruedas");
    let Combustible = document.getElementById("Combustible");
    let Cylindraje = document.getElementById("Cilindraje");
    let Cliente = document.getElementById("clientId");

    botonAgregarVehiculo.addEventListener("click", function() {
        let cabecera = new Headers();
        cabecera.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "Placa_p": Placa.value,
            "Modelo_p": Modelo.value,
            "Color_p": Color.value,
            "Ruedas_p": Ruedas.value,
            "Combustible_p": Combustible.value,
            "Cylindraje_p": Cylindraje.value,
            "cedulaCliente_p": Cliente.value

        });

        const requestOptions = {
            method: "POST",
            headers: cabecera,
            body: raw
        };

        fetch("http://localhost:3000/AgregarVehiculo", requestOptions)
            .then(response => response.json())
            .then(response => {
                console.log(response);
                if(response.estado){
                 alert("Agregado exitosamente");
                 Placa.value = "";
                 Modelo.value = "";
                 Color.value = "";
                 Ruedas.value = "";
                 Combustible.value = "";
                 Cylindraje.value = "";
                 Cliente.value = "";
                 MostrarVehiculos();
 
                }
                else{
                 alert(response.data);
                 Placa.value = "";
                 Modelo.value = "";
                 Color.value = "";
                 Ruedas.value = "";
                 Combustible.value = "";
                 Cylindraje.value = "";
                 Cliente.value = "";
                }

              
            })
            .catch(error => console.log("Ocurrió un error: " + error));
    });
})