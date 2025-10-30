function MostrarFacturasBuscadas(data) {
    const tbody = document.getElementById('results-table-body');
    tbody.innerHTML = '';
    if (Array.isArray(data)) {
        data[0].forEach(Factura => {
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
        
        
        document.querySelectorAll('.fa-refresh').forEach(icon => {
            icon.addEventListener('click', function() {
                MostrarFacturas(); //Llamo a la funcion para mostrar los servicios
            });
        });

    } else {
        tbody.innerHTML = 'No existen N°Facturas con ese id'; 
    }
}

let btnBuscarFactura = document.getElementById("btnBuscarFactura");
let NFactura = document.getElementById("FacturaId");

btnBuscarFactura.addEventListener("click", function() {
    let cabecera = new Headers();
    cabecera.append("Content-Type", "application/json");

    const raw = JSON.stringify({
        "IDFactura_p": NFactura.value
    });

    const requestOptions = {
        method: "POST",
        headers: cabecera,
        body: raw
    };

    fetch("http://localhost:3000/BuscarFacturas", requestOptions)
        .then((response) => response.json())
        .then((response) => {
            MostrarFacturasBuscadas(response.data); //Llamo a la funcion para mostrar las facturas buscadas
        })
        .catch((error) => console.log("Ocurrio un error" + error));
});