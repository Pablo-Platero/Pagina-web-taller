document.addEventListener('DOMContentLoaded', function() {
    // Función para cargar todos los servicios
    

    // Cargar los servicios cuando la página esté lista
    MostrarClientes();
});

let cabecera = new Headers();

cabecera.append("Content-Type", "application/json");

let confPeticion ={
    method: "POST",
    headers: cabecera
}


function MostrarClientes() {
    fetch('http://localhost:3000/listarClientes', confPeticion)  // Endpoint para obtener la lista de servicios
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const results = data.data; 
            const tbody = document.getElementById('results-table-body');
            tbody.innerHTML = '';  

            if (results.length > 0) {
                results.forEach(clientes => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${clientes.ID_CUSTOMER}</td>
                        <td>${clientes.NAME_CUSTOMER}</td>
                        <td>${clientes.adress}</td>
                        <td>${clientes.telephone}</td>
                         <td>
                            <button class="btn-edit btn btn-success btn-sm" 
                                    data-clientes-id="${clientes.ID_CUSTOMER}" 
                                    data-clientes-nombre="${clientes.NAME_CUSTOMER}" 
                                    data-clientes-direccion="${clientes.adress}" 
                                    data-clientes-telefono="${clientes.telephone}">
                                <i class="fas fa-edit"></i>
                            </button>
                        </td>
                    `;
                    tbody.appendChild(tr);

                });

                document.querySelectorAll('.btn-edit').forEach(button => {
                    button.addEventListener('click', function() {
                        const ClienteId = this.getAttribute('data-clientes-id');
                        const NombreCliente = this.getAttribute('data-clientes-nombre');
                        const direccion = this.getAttribute('data-clientes-direccion');
                        const telefono = this.getAttribute('data-clientes-telefono');

                        // Rellenar los campos del formulario con los datos del servicio
                        document.getElementById('clientId').value = ClienteId;
                        document.getElementById('NombreCliente').value = NombreCliente;
                        document.getElementById('Direccion').value = direccion;
                        document.getElementById('Telefono').value = telefono;
                    });
                });
            } else {
                tbody.innerHTML = '<tr><td colspan="4">No results found</td></tr>'; 
            }
        })
        .catch(error => console.error('Error fetching customers:', error));
}

