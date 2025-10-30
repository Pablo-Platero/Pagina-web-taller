let cabecera = new Headers();
cabecera.append("Content-Type", "application/json");

let confPeticion = {
    method: "POST",
    headers: cabecera
};

// Función para cargar todos los vehículos
function MostrarVehiculos() {
    fetch('http://localhost:3000/listarVehiculos', confPeticion)  // Endpoint para obtener la lista de vehículos
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const results = data.data; 
            const tbody = document.getElementById('results-table-body');
            tbody.innerHTML = '';  

            if (results.length > 0) {
                results.forEach(vehiculo => {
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
                        MostrarVehiculos(); // Llama a la función para recargar la lista de vehículos
                    });
                });

            } else {
                tbody.innerHTML = '<tr><td colspan="8">No results found</td></tr>'; 
            }
        })
        .catch(error => console.error('Error fetching vehicles:', error));
}
document.addEventListener('DOMContentLoaded', function() {

    // Cargar los vehículos cuando la página esté lista
    MostrarVehiculos();
});