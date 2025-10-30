let cabecera = new Headers();

cabecera.append("Content-Type", "application/json");

let confPeticion ={
    method: "POST",
    headers: cabecera
}


function MostrarClientess() {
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
                    `;
                    tbody.appendChild(tr);
                });
            } else {
                tbody.innerHTML = '<tr><td colspan="4">No results found</td></tr>'; 
            }
        })
        .catch(error => console.error('Error fetching customers:', error));
}

document.addEventListener('DOMContentLoaded', function() {
    // Función para cargar todos los servicios
  

    // Cargar los servicios cuando la página esté lista
    MostrarClientess();
});