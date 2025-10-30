let cabecera = new Headers();
cabecera.append("Content-Type", "application/json");

let confPeticion = {
    method: "POST",
    headers: cabecera
};

// Función para cargar todos los servicios
function MostrarServicios() {
    fetch('http://localhost:3000/listarServicios', confPeticion)  // Endpoint para obtener la lista de servicios
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const results = data.data; 
            const tbody = document.getElementById('results-table-body');
            tbody.innerHTML = '';  
            if (results.length > 0) {
                results.forEach(service => {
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
                
                // Añadir el evento de clic al ícono de refrescar
                document.querySelectorAll('.fa-refresh').forEach(icon => {
                    icon.addEventListener('click', function() {
                        MostrarServicios(); // Llama a la función para recargar los servicios
                    });
                });

            } else {
                tbody.innerHTML = '<tr><td colspan="5">No results found</td></tr>'; 
            }
        })
        .catch(error => console.error('Error fetching services:', error));
}

// Cargar los servicios cuando la página esté lista
document.addEventListener('DOMContentLoaded', function() {
    MostrarServicios();
});