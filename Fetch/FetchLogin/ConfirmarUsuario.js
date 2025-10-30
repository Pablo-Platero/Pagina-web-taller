let btnConfirmarUsuario = document.getElementById("btnIngresar");

btnConfirmarUsuario.addEventListener("click", function(event) {
    event.preventDefault(); 

    // Obtener los valores dentro del manejador de eventos
    let usuario = document.getElementById("txtUsuario").value;
    let contrasennia = document.getElementById("txtContrasennia").value;

    // Configurar los datos a enviar en el cuerpo de la petición
    const datos = {
        "Usuario_n": usuario,
        "Contrasennia_n": contrasennia
    };
     
    // Configurar la cabecera de la petición
    const cabecera = new Headers();
    cabecera.append("Content-Type", "application/json");

    // Configurar la petición
    const confPeticion = {
        method: "POST",
        headers: cabecera,
        body: JSON.stringify(datos) 
    };

    // Enviar la petición
    fetch("http://localhost:3000/usuario", confPeticion)
        .then(response => {
            if (response.ok) {
                window.location.assign("/dashgum/Theme/index.html");
                return response.json();
                
            } else {
                document.getElementById("errorMessage").textContent = "Intenta de nuevo";
                alert("Contraseña o Usuario incorrectos")
                return null;
                
            }
        })
        .then(data => {
            if (data) {
                console.log(data); 
            }
        })
        .catch(error => {
            document.getElementById("errorMessage").textContent = "Error al enviar la solicitud: " + error.message;
        });
});