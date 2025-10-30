let btnEliminarCliente = document.getElementById("btnEliminarCliente");
let ClienteEliminar = document.getElementById("cedulaEliminar");

btnEliminarCliente.addEventListener("click", function() {
   
    const cedula = ClienteEliminar.value.trim();

    
    if (cedula === "") {
        alert("Por favor, ingrese un número de cédula.");
        return;
    }

    
    const confirmacion = confirm(`¿Está seguro de eliminar el cliente con el número de cédula ${cedula}?`);
    
    if (confirmacion) {
       
        let cabecera = new Headers();
        cabecera.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "CedulaCliente_p": cedula
        });

        const requestOptions = {
            method: "POST",
            headers: cabecera,
            body: raw
        };

        fetch("http://localhost:3000/EliminarClientes", requestOptions)
            .then(response => response.json())
            .then(response => {
                if(response.data){
                    alert(response.data);
                    ClienteEliminar.value = "";
                }
                else{
                    alert(response.estado);
                    ClienteEliminar.value = "";
                }

                MostrarClientess();
              
            })
            .catch(error => console.log("Ocurrió un error: " + error));
    } else {
        
        console.log("Eliminación cancelada");
    }
});