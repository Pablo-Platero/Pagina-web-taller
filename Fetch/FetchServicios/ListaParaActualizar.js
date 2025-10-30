document.addEventListener('DOMContentLoaded', function() {
    // Configuración para las solicitudes fetch
    // Llamar a la función para cargar los servicios cuando la página esté lista
    MostrarServicios();
});

const confPeticion = {
    method: 'POST', // Método GET para obtener datos
    headers: new Headers({
        'Content-Type': 'application/json'
    })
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
                        <td>
                            <button class="btn-edit btn btn-success btn-sm" 
                                    data-service-id="${service.IDservices}" 
                                    data-service-name="${service.name_service}" 
                                    data-service-specialty="${service.IDEspecialidad}" 
                                    data-service-price="${service.precio}">
                                <i class="fas fa-edit"></i>
                            </button>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });

                // Añadir manejador de eventos a los botones de edición
                document.querySelectorAll('.btn-edit').forEach(button => {
                    button.addEventListener('click', function() {
                        const serviceId = this.getAttribute('data-service-id');
                        const serviceName = this.getAttribute('data-service-name');
                        const serviceSpecialty = this.getAttribute('data-service-specialty');
                        const servicePrice = this.getAttribute('data-service-price');

                        // Rellenar los campos del formulario con los datos del servicio
                        document.getElementById('IdServicio').value = serviceId;
                        document.getElementById('NombreServicio').value = serviceName;
                        document.getElementById('EspecialidadServicio').value = serviceSpecialty;
                        document.getElementById('PrecioServicio').value = servicePrice;
                    });
                });
            } else {
                tbody.innerHTML = '<tr><td colspan="5">No results found</td></tr>'; 
            }
        })
        .catch(error => console.error('Error fetching services:', error));
}
