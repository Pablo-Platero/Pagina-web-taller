document.addEventListener('DOMContentLoaded', function() {
    let btnAgregarCliente = document.getElementById("btnAgregarCliente");
    let idCliente = document.getElementById("clientId");
    let nombreCliente = document.getElementById("NombreCliente");
    let Direccion = document.getElementById("Direccion");
    let Telefono = document.getElementById("Telefono");

    btnAgregarCliente.addEventListener("click", function() {
        let cabecera = new Headers();
        cabecera.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "CedulaCliente_p": idCliente.value,
            "NombreCliente_p": nombreCliente.value,
            "Direccion_p": Direccion.value,
            "Telefono_p": Telefono.value
        });

        const requestOptions = {
            method: "POST",
            headers: cabecera,
            body: raw
        };
        
        fetch("http://localhost:3000/AgregarClientes", requestOptions)
            .then(response => response.json())

            .then(response => {
                console.log(response);
                    
                    if(response.estado){
                        alert("Agregado exitosamente");
                        idCliente.value = "";
                        nombreCliente.value = "";
                        Direccion.value = "";
                        Telefono.value = "";
                        MostrarClientes();
                    }
                    else{
                        alert(response.data);
                        idCliente.value = "";
                        nombreCliente.value = "";
                        Direccion.value = "";
                        Telefono.value = "";
                       }

                    
                })
                
                
                     
                .catch(error => console.log("Ocurrió un error: " + error));
            });
            
    });
