document.addEventListener('DOMContentLoaded', function() {
    let btnAgregarFactura = document.getElementById("btnAgregarFactura");
    let idFactura = document.getElementById("Factura");
    let Fecha = document.getElementById("FechaFactura");
    let idCliente = document.getElementById("clienteId");
    let ServicioId = document.getElementById("servicioId");
    let cantidad = document.getElementById("unidades");
    let descuento = document.getElementById("descuento");

    btnAgregarFactura.addEventListener("click", function() {
        let cabecera = new Headers();
        cabecera.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "IDFactura_p": idFactura.value,
            "Fecha_p": Fecha.value,
            "IDCliente_p": idCliente.value,
            "IDServicio_p": ServicioId.value,
            "Cantidad_p": cantidad.value,
            "Descuento_p": descuento.value
        });

        const requestOptions = {
            method: "POST",
            headers: cabecera,
            body: raw
        };

        fetch("http://localhost:3000/AgregarFacturas", requestOptions)
            .then(response => response.json())
            .then(responseData => {
                console.log(responseData);
                if (responseData.estado) {
                    alert("Factura agregada exitosamente");

                    // Enviar mensaje de WhatsApp después de agregar la factura
                    enviarMensajeWhatsApp(responseData.telefono);

                    // Limpiar campos
                    idFactura.value = "";
                    idCliente.value = "";
                    ServicioId.value = "";
                    cantidad.value = "";
                    descuento.value = "";

                    MostrarFacturas(); 
                } else {
                    alert(responseData.data);
                    idFactura.value = "";
                    idCliente.value = "";
                    ServicioId.value = "";
                    cantidad.value = "";
                    descuento.value = "";
                }
            })
            .catch(error => console.log("Ocurrió un error: " + error));
    });

    function enviarMensajeWhatsApp(telefonoCliente) {
        if (telefonoCliente) {
            const clientId = "client-1725286772538-bc13qvwr"; 
            const mensaje = "Gracias por su compra!!!!";
            
            const raw = JSON.stringify({
                "clientId": clientId,
                "phoneNumber": telefonoCliente,
                "message": mensaje
            });
    
            const requestOptions = {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: raw
            };
    
            fetch("https://sigaeapp.com:5000/send-wa-message", requestOptions)
                .then(response => {
                    console.log("Respuesta cruda del servicio de WhatsApp:", response);
                    return response.json().catch(() => {
                        console.error("No se pudo parsear la respuesta JSON");
                        return {}; // Retorna un objeto vacío si falla el parseo
                    });
                })
                .then(response => {
                    console.log("Respuesta del servicio de WhatsApp:", response);
                    if (response.estado) {
                        console.log("Mensaje de WhatsApp enviado exitosamente.");
                    } else {
                        console.error("Error al enviar el mensaje: " + (response.data || "Desconocido"));
                    }
                })
                .catch(error => {
                    console.error("Detalles del error al enviar el mensaje de WhatsApp:", error);
                });
        } else {
            console.error("Número de teléfono del cliente no disponible.");
        }
    }
});