
function MostrarClientes() {
    let cabecera = new Headers();
    cabecera.append("Content-Type", "application/json");

    let confPeticion = {
        method: "POST",
        headers: cabecera
    };

    fetch('http://localhost:3000/listarClientes', confPeticion)  // Endpoint para obtener la lista de clientes
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const results = data.data; 
            const tbody = document.getElementById('results-table-body');
            tbody.innerHTML = '';  

            if (results.length > 0) {
                results.forEach(cliente => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${cliente.ID_CUSTOMER}</td>
                        <td>${cliente.NAME_CUSTOMER}</td>
                        <td>${cliente.adress}</td>
                        <td>${cliente.telephone}</td>
                        <td><i class="fa fa-refresh" style="cursor: pointer;"></i></td> <!-- Ícono de refrescar -->
                    `;
                    tbody.appendChild(tr);
                });
                
                // Añadir el evento de clic al ícono de refrescar
                document.querySelectorAll('.fa-refresh').forEach(icon => {
                    icon.addEventListener('click', function() {
                        MostrarServicios(); // Llama a la función para recargar los clientes
                    });
                });
            } else {
                tbody.innerHTML = '<tr><td colspan="5">No results found</td></tr>'; 
            }
        })
        .catch(error => console.error('Error fetching customers:', error));
}
document.addEventListener('DOMContentLoaded', function() {
    

    // Cargar los clientes cuando la página esté lista
    MostrarClientes();
});