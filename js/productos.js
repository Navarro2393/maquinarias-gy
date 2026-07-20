/*========================================

        CATÁLOGO DE PRODUCTOS

=========================================*/

const contenedor = document.getElementById("contenedorProductos");
const contador = document.getElementById("contadorProductos");
const buscador = document.getElementById("buscarProducto");
const sugerencias = document.getElementById("sugerenciasBusqueda");

let categoriaActual = "Todos";
let textoBusqueda = "";

/*========================================

        MOSTRAR PRODUCTOS

=========================================*/
function mostrarSugerencias(texto){

    sugerencias.innerHTML="";

    if(texto===""){

        sugerencias.style.display="none";

        return;

    }

    const resultados = PRODUCTOS.filter(producto=>

        producto.nombre.toLowerCase().includes(texto)

    );

    if(resultados.length===0){

        sugerencias.style.display="none";

        return;

    }

    resultados.slice(0,5).forEach(producto=>{

        sugerencias.innerHTML += `

        <div class="search-item"

        onclick="window.location='producto.html?id=${producto.id}'">

            <img
            src="${producto.imagen}"
            alt="${producto.nombre}">

            <div class="search-info">

                <strong>${producto.nombre}</strong>

                <small>${producto.categoria}</small>

                <span>

                    <i class="fa-solid fa-circle-check"></i>

                    ${producto.stock}

                </span>

            </div>

        </div>

        `;

    });

    sugerencias.style.display="block";

}
function mostrarProductos(lista){

    contenedor.innerHTML = "";

    if(lista.length === 0){

        contenedor.innerHTML = `

            <div class="col-12 text-center py-5">

                <h3>No se encontraron productos.</h3>

                <p>Intenta con otra búsqueda.</p>

            </div>

        `;

    }else{

        lista.forEach(producto=>{

            contenedor.innerHTML += `

            <div
class="col-lg-4 col-md-6 producto-item"
data-aos="fade-up">

                <div class="card-producto">

                   <div class="imagen-producto">

    <img
    src="${producto.imagen}"
    alt="${producto.nombre}">

    <span class="badge-stock">

        <i class="fa-solid fa-circle-check"></i>

        ${producto.stock}

    </span>

    <a
        href="producto.html?id=${producto.id}"
        class="quick-view">

        <i class="fa-solid fa-eye"></i>

        Ver detalles

    </a>

</div>

                    <div class="card-body-producto">

                        <h4>

                            ${producto.nombre}

                        </h4>

                        <p>

                            ${producto.descripcion}

                        </p>

                        <div class="producto-info">

    <div>

        <i class="fa-solid fa-shield-halved"></i>
        <small>12 meses</small>

    </div>

    <div>

        <i class="fa-solid fa-box-open"></i>
        <small>${producto.stock}</small>

    </div>

    <div>

        <i class="fa-solid fa-award"></i>
        <small>${producto.marca}</small>

    </div>

</div>

                        <div class="botones-producto">

                            <a
                            href="producto.html?id=${producto.id}"
                            class="btn-ver">

                                Ver detalles

                            </a>

                            <a
                            href="https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent("Hola, deseo cotizar el producto: " + producto.nombre)}"
                            target="_blank"
                            class="btn-cotizar">

                                <i class="fa-brands fa-whatsapp"></i>

                                Cotizar

                            </a>

                        </div>

                    </div>

                </div>

            </div>

            `;

        });

    }

    contador.textContent = `Mostrando ${lista.length} producto(s)`;

}

/*========================================

        FILTRAR PRODUCTOS

=========================================*/

function aplicarFiltros(){

    let resultado = PRODUCTOS;

    if(categoriaActual !== "Todos"){

        resultado = resultado.filter(producto=>{

            return producto.categoria === categoriaActual;

        });

    }

    if(textoBusqueda !== ""){

        resultado = resultado.filter(producto=>{

            return(

                producto.nombre.toLowerCase().includes(textoBusqueda)

                ||

                producto.descripcion.toLowerCase().includes(textoBusqueda)

                ||

                producto.categoria.toLowerCase().includes(textoBusqueda)

            );

        });

    }

    mostrarProductos(resultado);

}

/*========================================

        CATEGORÍAS

=========================================*/

const categorias = document.querySelectorAll(".category-card");

categorias.forEach(card=>{

    card.addEventListener("click",()=>{

        categoriaActual = card.dataset.categoria;

        aplicarFiltros();

        document.querySelector(".products-page").scrollIntoView({

            behavior:"smooth"

        });

    });

});

/*========================================

        BUSCADOR

=========================================*/

const loader = document.getElementById("loaderBusqueda");

if(buscador){

    /*----------------------------
        SUGERENCIAS
    -----------------------------*/

    buscador.addEventListener("input",()=>{

        mostrarSugerencias(
            buscador.value.toLowerCase()
        );

    });

    /*----------------------------
        BUSCAR AL PRESIONAR ENTER
    -----------------------------*/

    buscador.addEventListener("keydown",(e)=>{

        if(e.key==="Enter"){

            textoBusqueda = buscador.value.toLowerCase();

            loader.style.display="block";

            contenedor.innerHTML="";

            contador.textContent="";

            setTimeout(()=>{

                aplicarFiltros();

                loader.style.display="none";

                sugerencias.style.display="none";

                document.querySelector(".products-page").scrollIntoView({

                    behavior:"smooth"

                });

            },900);

        }

    });

}
/*========================================

        INICIO

=========================================*/

if (contenedor) {

    mostrarProductos(PRODUCTOS);

}