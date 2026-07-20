/*========================================

        COMPONENTES

=========================================*/

async function cargarComponente(id, archivo){

    const contenedor = document.getElementById(id);

    if(!contenedor) return;

    const respuesta = await fetch(archivo);

    contenedor.innerHTML = await respuesta.text();

}

async function iniciarSitio(){

    await cargarComponente("navbar-container","components/navbar.html");

    await cargarComponente("footer-container","components/footer.html");

    // Avisamos que ya cargó todo
    document.dispatchEvent(new Event("componentesCargados"));

}

iniciarSitio();