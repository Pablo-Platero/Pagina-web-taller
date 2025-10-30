function MostrarServiciosBuscados(data) {
    const tbody = document.getElementById('results-table-body');
    tbody.innerHTML = '';
    if (Array.isArray(data) && data.length > 0) {
        data.forEach(service => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${service.IDservices}</td>
                <td>${service.name_service}</td>
                <td>${service.IDEspecialidad}</td>
                <td>${service.precio}</td>
                <td><i class="fa fa-refresh" style="cursor: pointer;"></i></td> <!-- Ícono de refrescar -->
            `;
            tbody.appendChild(tr);
        });
        
        
        document.querySelectorAll('.fa-refresh').forEach(icon => {
            icon.addEventListener('click', function() {
                MostrarServicios(); // Llama a la función para mostrar los servicios
            });
        });

    } else {
        tbody.innerHTML = `
            <tr>
                <td colspan="5">No se encuentran servicios con ese ID
                <i class="fa fa-refresh" style="cursor: pointer;" id="refresh-icon"></i></td>
            </tr>`;
        
        
        document.getElementById('refresh-icon').addEventListener('click', function() {
            MostrarServicios(); // Llama a la función para mostrar la lista de servicios
        });
    }
}

let botonBuscar = document.getElementById("btnBuscarServicio");
let idServicio = document.getElementById("serviceId");

botonBuscar.addEventListener("click", function() {
    let cabecera = new Headers();
    cabecera.append("Content-Type", "application/json");

    const raw = JSON.stringify({
        "IDServicio_p": idServicio.value
    });

    const requestOptions = {
        method: "POST",
        headers: cabecera,
        body: raw
    };

    fetch("http://localhost:3000/BuscarServicio", requestOptions)
        .then(response => response.json())
        .then(response => {
            MostrarServiciosBuscados(response.data); // Llama a la función para mostrar los servicios buscados
            idServicio.value="";
        })
        .catch(error => console.log("Ocurrió un error: " + error));
});