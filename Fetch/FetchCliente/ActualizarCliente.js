document.addEventListener('DOMContentLoaded', function() {
    let btnActualizarCliente = document.getElementById("btnActualizarCliente");
    let idCliente = document.getElementById("clientId");
    let nombreCliente = document.getElementById("NombreCliente");
    let Direccion = document.getElementById("Direccion");
    let Telefono = document.getElementById("Telefono");

    btnActualizarCliente.addEventListener("click", function() {
        let cabecera = new Headers();
        cabecera.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "CedulaCliente_n": idCliente.value,
            "NombreCliente_n": nombreCliente.value,
            "Direccion_n": Direccion.value,
            "Telefono_n": Telefono.value
        });

        const requestOptions = {
            method: "POST",
            headers: cabecera,
            body: raw
        };

        fetch("http://localhost:3000/ActualizarClientes", requestOptions)
        .then(response => response.json())
        .then(response => {
            if(response.data){
                alert(response.data);
                idCliente.value="";
                nombreCliente.value="";
                Direccion.value="";
                Telefono.value="";
            }
            else{
                alert(response.estado);
                idCliente.value="";
                nombreCliente.value="";
                Direccion.value="";
                Telefono.value="";
            }

                MostrarClientes();
            })
            .catch(error => {
                console.error("Ocurrió un error: ", error);
                alert("Se produjo un error. Por favor, inténtelo de nuevo.");
            });
    });
});