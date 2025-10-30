let cabecera = new Headers();

cabecera.append("Content-Type", "application/json");

let confPeticion ={
    method: "POST",
    headers: cabecera
}


function MostrarVehiculos() {
    fetch('http://localhost:3000/listarVehiculos', confPeticion)  // Endpoint para obtener la lista de servicios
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
                    `;
                    tbody.appendChild(tr);
                });
            } else {
                tbody.innerHTML = '<tr><td colspan="4">No results found</td></tr>'; 
            }
        })
        .catch(error => console.error('Error fetching services:', error));
}


document.addEventListener('DOMContentLoaded', function() {
    // Función para cargar todos los servicios
    
    // Cargar los servicios cuando la página esté lista
    MostrarVehiculos();
});