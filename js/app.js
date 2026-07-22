//==============================
//
// NAVBAR SCROLL
//
//==============================

document.addEventListener("componentesCargados",()=>{

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll",()=>{

        if(window.scrollY>80){

            navbar.classList.add("navbar-scroll");

        }else{

            navbar.classList.remove("navbar-scroll");

        }

    });

});
/*========================================

        MAQUINARIAS G&Y

=========================================*/

//===============================
//
// ENLACES
//
//===============================

const urlWhatsapp =
`https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(EMPRESA.mensajeGeneral)}`;


//===============================
//
// HERO
//
//===============================

const heroWhatsapp = document.querySelector(".btn-whatsapp");

if(heroWhatsapp){

    heroWhatsapp.href = urlWhatsapp;

}


//===============================
//
// NAVBAR
//
//===============================

const navWhatsapp = document.querySelector(".btn-whatsapp-nav");

if(navWhatsapp){

    navWhatsapp.href = urlWhatsapp;

}

/*========================================

        BOTONES DE PRODUCTOS

=========================================*/

const botonesProductos = document.querySelectorAll(".btn-producto");

botonesProductos.forEach(boton => {

    boton.addEventListener("click", function(e){

        e.preventDefault();

        const producto = this.dataset.producto;

        const mensaje = `Hola, vi su página web y deseo cotizar el siguiente producto: ${producto}. ¿Podrían brindarme más información?`;

        const url = `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(mensaje)}`;

        window.open(url,"_blank");

    });

});

/*========================================

        DATOS DE CONTACTO

=========================================*/

const telefono = document.getElementById("telefonoEmpresa");
const correo = document.getElementById("correoEmpresa");
const direccion = document.getElementById("direccionEmpresa");
const whatsapp = document.getElementById("whatsappEmpresa");

if (telefono) {

    telefono.href = `tel:${EMPRESA.whatsapp}`;

    telefono.textContent = EMPRESA.telefono;

}

if (correo) {

    correo.href = `mailto:${EMPRESA.correo}`;

    correo.textContent = EMPRESA.correo;

}

if (direccion) {

    direccion.href = EMPRESA.mapa;

    direccion.textContent = EMPRESA.direccion;

}

if (whatsapp) {

    whatsapp.href = urlWhatsapp;

}

/*========================================

        FOOTER

=========================================*/

const footerTelefono = document.getElementById("footerTelefono");
const footerCorreo = document.getElementById("footerCorreo");
const footerWhatsapp = document.getElementById("footerWhatsapp");

if (footerTelefono){

    footerTelefono.href = `tel:${EMPRESA.whatsapp}`;
    footerTelefono.textContent = EMPRESA.telefono;

}

if (footerCorreo){

    footerCorreo.href = `mailto:${EMPRESA.correo}`;
    footerCorreo.textContent = EMPRESA.correo;

}

if (footerWhatsapp){

    footerWhatsapp.href = urlWhatsapp;

}

/*========================================

        WHATSAPP FLOTANTE

=========================================*/

const whatsappFloat = document.querySelector(".whatsapp-float");

if (whatsappFloat) {

    whatsappFloat.setAttribute("href", urlWhatsapp);

}

/*========================================

        BOTÓN SUBIR

=========================================*/

const btnTop = document.getElementById("btnTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        btnTop.style.display = "flex";

    }else{

        btnTop.style.display = "none";

    }

});

if (btnTop) {

    btnTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*========================================

        LOADER

=========================================*/

window.addEventListener("load",()=>{

    const loader = document.getElementById("loader");

    setTimeout(()=>{

        loader.style.opacity="0";

        loader.style.visibility="hidden";

    },1800);

});
/*========================================

    LOADER EN CAMBIO DE PÁGINAS (NAVBAR)

=========================================*/

const pageLoader = document.getElementById("loader");

document.querySelectorAll(".navbar .nav-link").forEach(link=>{

    link.addEventListener("click",function(e){

        const href = this.getAttribute("href");

        // Solo páginas HTML
        if(
            href &&
            href.endsWith(".html")
        ){

            e.preventDefault();

            if(pageLoader){

                pageLoader.style.display="flex";

            }

            setTimeout(()=>{

                window.location.href=href;

            },600);

        }

    });

});