let cabecera = new Headers();
cabecera.append("Content-Type", "application/json");

let confPeticion = {
    method: "POST",
    headers: cabecera
};

// Función para cargar todos los vehículos
function MostrarFacturas() {
    fetch('http://localhost:3000/ListarFacturas', confPeticion)  // Endpoint para obtener la lista de vehículos
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const results = data.data; 
            const tbody = document.getElementById('results-table-body');
            tbody.innerHTML = '';  

            if (results.length > 0) {
                results[0].forEach(Factura => {
                    console.log(Factura);
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${Factura.IDFactura}</td>
                        <td>${Factura.Fecha_Factura}</td>
                        <td>${Factura.ID_CUSTOMER}</td>
                        <td>${Factura.NAME_CUSTOMER}</td>
                        <td>${Factura.adress}</td>
                        <td>${Factura.telephone}</td>
                        <td>${Factura.IDservicio}</td>
                        <td>${Factura.Nombre_Servicio}</td>
                        <td>${Factura.Cantidad_Servicio}</td>
                        <td>${Factura.Precio}</td>
                        <td>${Factura.Monto}</td>
                        <td>${Factura.Descuento}</td>
                        <td>${Factura.Total_IVA}</td>
                        <td>${Factura.Total}</td>
                        <td><i class="fa fa-refresh" style="cursor: pointer;"></i></td> <!-- Ícono de refrescar -->
                    `;
                    tbody.appendChild(tr);
                });
                
                // Añadir el evento de clic al ícono de refrescar
                document.querySelectorAll('.fa-refresh').forEach(icon => {
                    icon.addEventListener('click', function() {
                        MostrarFacturas(); // Llama a la función para recargar la lista de vehículos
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
    MostrarFacturas();
});