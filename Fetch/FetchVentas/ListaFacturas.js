let cabecera = new Headers();
cabecera.append("Content-Type", "application/json");

let confPeticion = {
    method: "POST",
    headers: cabecera
};

function MostrarFacturas() {
    fetch('http://localhost:3000/ListarFacturas', confPeticion)
    .then(response => {
        // Verifica si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log(data); // Verifica la estructura aquí

        // Asegúrate de que `data.data` sea un array
        const results = data.data;
        console.log(results); 

        const tbody = document.getElementById('results-table-body');
        tbody.innerHTML = '';  

        if (results && Array.isArray(results)) {
            results[0].forEach(Factura => {
                console.log(Factura); // Verifica cada objeto de factura aquí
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
                `;
                tbody.appendChild(tr);
            });
        } else {
            tbody.innerHTML = '<tr><td colspan="13">No results found</td></tr>'; 
        }
    })
    .catch(error => console.error('Error fetching services:', error));
}

document.addEventListener('DOMContentLoaded', function() {
    MostrarFacturas();
});