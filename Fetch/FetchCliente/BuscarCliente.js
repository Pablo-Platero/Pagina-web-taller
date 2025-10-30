function MostrarClientesBuscados(data) {
    const tbody = document.getElementById('results-table-body');
    tbody.innerHTML = '';
    if (Array.isArray(data)) {
        data.forEach(cliente => {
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

        
        document.querySelectorAll('.fa-refresh').forEach(icon => {
            icon.addEventListener('click', function() {
                MostrarClientes(); // Llamo a la función para recargar la lista completa de clientes
            });
        });
    } else {
        tbody.innerHTML = `
        <tr>
            <td colspan="5">No se encuentran clientes con ese numero de cedula
            <i class="fa fa-refresh" style="cursor: pointer;" id="refresh-icon"></i></td>
        </tr>`;

        document.getElementById('refresh-icon').addEventListener('click', function() {
            MostrarClientes(); // Llama a la función para mostrar la lista de clientes
        });
    }
}


let btnBuscarCliente = document.getElementById("btnBuscarCliente");
let idCliente = document.getElementById("clientId");

btnBuscarCliente.addEventListener("click", function() {
    let cabecera = new Headers();
    cabecera.append("Content-Type", "application/json");

    const raw = JSON.stringify({
        "IDCliente_p": idCliente.value
    });

    const requestOptions = {
        method: "POST",
        headers: cabecera,
        body: raw
    };

    fetch("http://localhost:3000/BuscarClientes", requestOptions) 
        .then(response => response.json())
        .then(response => {
            MostrarClientesBuscados(response.data); // Llam0 a la función para mostrar los resultados de la búsqueda
            idCliente.value="";
        })
        .catch(error => console.log("Ocurrió un error: " + error));
});