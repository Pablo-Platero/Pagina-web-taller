const confPeticion = {
    method: 'POST', // Asegúrate de que el método es POST si estás enviando datos, pero para listar normalmente es GET
    headers: new Headers({
        'Content-Type': 'application/json'
    })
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
                        <td>
                            <button class="btn-edit btn btn-success btn-sm" 
                                    data-vehiculo-placa="${vehiculo.VEHICLE_PLATE}" 
                                    data-vehiculo-modelo="${vehiculo.VEHICLE_MODEL}" 
                                    data-vehiculo-color="${vehiculo.COLOR}" 
                                    data-vehiculo-ruedas="${vehiculo.WHEELS}"
                                    data-vehiculo-combustible="${vehiculo.FUEL}"
                                    data-vehiculo-cylindraje="${vehiculo.CYLINDER}"
                                    data-vehiculo-clientes="${vehiculo.ID_CLIENTES}">
                                <i class="fas fa-edit"></i>
                            </button>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });

                // Añadir manejador de eventos a los botones de edición
                document.querySelectorAll('.btn-edit').forEach(button => {
                    button.addEventListener('click', function() {
                        const Placa = this.getAttribute('data-vehiculo-placa');
                        const modelo = this.getAttribute('data-vehiculo-modelo');
                        const color = this.getAttribute('data-vehiculo-color');
                        const ruedas = this.getAttribute('data-vehiculo-ruedas');
                        const combustible = this.getAttribute('data-vehiculo-combustible');
                        const cylindraje = this.getAttribute('data-vehiculo-cylindraje');
                        const cliente = this.getAttribute('data-vehiculo-clientes');

                        // Rellenar los campos del formulario con los datos del vehículo
                        document.getElementById('Placa').value = Placa;
                        document.getElementById('Modelo').value = modelo;
                        document.getElementById('Color').value = color;
                        document.getElementById('Ruedas').value = ruedas;
                        document.getElementById('Combustible').value = combustible;
                        document.getElementById('Cilindraje').value = cylindraje;
                        document.getElementById('clientId').value = cliente;
                    });
                });
            } else {
                tbody.innerHTML = '<tr><td colspan="8">No results found</td></tr>'; 
            }
        })
        .catch(error => console.error('Error fetching vehicles:', error));
}





document.addEventListener('DOMContentLoaded', function() {
    // Configuración para las solicitudes fetch
  
    // Cargar los vehículos cuando la página esté lista
    MostrarVehiculos();
});