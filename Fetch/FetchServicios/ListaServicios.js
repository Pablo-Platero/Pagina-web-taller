
let cabecera = new Headers();

cabecera.append("Content-Type", "application/json");

let confPeticion ={
    method: "POST",
    headers: cabecera
}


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
    
    
    // Cargar los servicios cuando la página esté lista
    MostrarServicios();
});