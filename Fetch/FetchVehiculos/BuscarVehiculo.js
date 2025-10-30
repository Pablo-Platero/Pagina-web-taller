// Función para mostrar los vehículos buscados
function MostrarVehiculosBuscados(data) {
    const tbody = document.getElementById('results-table-body');
    tbody.innerHTML = '';
    if (Array.isArray(data)) {
        data.forEach(vehiculo => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${vehiculo.VEHICLE_PLATE}</td>
                <td>${vehiculo.VEHICLE_MODEL}</td>
                <td>${vehiculo.COLOR}</td>
                <td>${vehiculo.WHEELS}</td>
                <td>${vehiculo.FUEL}</td>
                <td>${vehiculo.CYLINDER}</td>
                <td>${vehiculo.ID_CLIENTES}</td>
                <td><i class="fa fa-refresh" style="cursor: pointer;"></i></td> <!-- Ícono de refrescar -->
            `;
            tbody.appendChild(tr);
        });

        // Añadir el evento de clic al ícono de refrescar
        document.querySelectorAll('.fa-refresh').forEach(icon => {
            icon.addEventListener('click', function() {
                MostrarVehiculos(); 
            });
        });
        
    } else {
        tbody.innerHTML = `
        <tr>
            <td colspan="5">No se encuentran vehiculos con ese numero de placa 
            <i class="fa fa-refresh" style="cursor: pointer;" id="refresh-icon"></i></td>
        </tr>`;

        document.getElementById('refresh-icon').addEventListener('click', function() {
            MostrarVehiculos(); // Llama a la función para mostrar la lista de clientes
        });
    }
}

let btnBuscarVehiculo = document.getElementById("btnBuscarVehiculo");
let placa = document.getElementById("placa");

btnBuscarVehiculo.addEventListener("click", function() {
    let cabecera = new Headers();
    cabecera.append("Content-Type", "application/json");

    const raw = JSON.stringify({
        "Placa_p": placa.value
    });

    const requestOptions = {
        method: "POST",
        headers: cabecera,
        body: raw
    };

    fetch("http://localhost:3000/BuscarVehiculo", requestOptions)
        .then(response => response.json())
        .then(response => {
            MostrarVehiculosBuscados(response.data); // Llama a la función para mostrar la busqueda
            placa.value="";
        })
        .catch(error => console.log("Ocurrió un error: " + error));
});