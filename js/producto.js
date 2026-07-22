/*========================================

        DETALLE DEL PRODUCTO

=========================================*/

// Obtener el ID desde la URL
const parametros = new URLSearchParams(window.location.search);
const idProducto = parseInt(parametros.get("id"));

// Buscar producto
const producto = PRODUCTOS.find(item => item.id === idProducto);

// Si no existe el producto
if (!producto) {

    document.body.innerHTML = `
        <div style="
            display:flex;
            justify-content:center;
            align-items:center;
            height:100vh;
            flex-direction:column;
            font-family:Arial,sans-serif;
            text-align:center;
        ">
            <h1>Producto no encontrado</h1>
            <p>El producto que buscas no existe.</p>

            <a
                href="productos.html"
                style="
                    margin-top:20px;
                    padding:12px 25px;
                    background:#FF9F1C;
                    color:#fff;
                    text-decoration:none;
                    border-radius:8px;
                    font-weight:bold;
                ">
                Volver al catálogo
            </a>
        </div>
    `;

    throw new Error("Producto no encontrado");

}

/*========================================

        REFERENCIAS HTML

=========================================*/

const breadcrumb = document.getElementById("breadcrumbNombre");

const imagen = document.getElementById("imagenPrincipal");

const categoria = document.getElementById("categoriaProducto");

const categoriaFicha = document.getElementById("categoriaFicha");

const nombre = document.getElementById("nombreProducto");

const descripcion = document.getElementById("descripcionProducto");

const marca = document.getElementById("marcaProducto");

const garantia = document.getElementById("garantiaProducto");

const stock = document.getElementById("stockProducto");

const btnCotizar = document.getElementById("btnCotizar");

/*========================================

        CARGAR INFORMACIÓN

=========================================*/

breadcrumb.textContent = producto.nombre;

imagen.src = producto.imagen;
imagen.alt = producto.nombre;
/*========================================

        GALERÍA DE IMÁGENES

=========================================*/

const contenedorMiniaturas = document.getElementById("miniaturas");

if(contenedorMiniaturas){

    const imagenes = producto.galeria || [producto.imagen];

    imagenes.forEach((ruta,index)=>{

        const img=document.createElement("img");

        img.src=ruta;

        img.alt=producto.nombre;

        img.className="miniatura";

        if(index===0){

            img.classList.add("activa");

        }

        img.addEventListener("click",()=>{

            imagen.src=ruta;

            document.querySelectorAll(".miniatura").forEach(i=>{

                i.classList.remove("activa");

            });

            img.classList.add("activa");

        });

        contenedorMiniaturas.appendChild(img);

    });

}
categoria.textContent = producto.categoria;

categoriaFicha.textContent = producto.categoria;

nombre.textContent = producto.nombre;

descripcion.textContent = producto.descripcion;

marca.textContent = producto.marca;

garantia.textContent = producto.garantia;

stock.textContent = producto.stock;

/*========================================

        BOTÓN WHATSAPP

=========================================*/

btnCotizar.href =
`https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(
`Hola, deseo cotizar el producto: ${producto.nombre}.`
)}`;

/*========================================

        PRODUCTOS RELACIONADOS

=========================================*/

const relacionados = document.getElementById("relacionados");

const productosRelacionados = PRODUCTOS.filter(item =>

    item.categoria === producto.categoria &&
    item.id !== producto.id

);

productosRelacionados.forEach(item => {

    relacionados.innerHTML += `

    <div class="col-lg-4 col-md-6">

        <div class="card-producto">

            <img
                src="${item.imagen}"
                alt="${item.nombre}">

            <div class="card-body-producto">

                <span class="categoria">

                    ${item.categoria}

                </span>

                <h4>

                    ${item.nombre}

                </h4>

                <p>

                    ${item.descripcion}

                </p>

                <div class="botones-producto">

                    <a
                        href="producto.html?id=${item.id}"
                        class="btn-ver">

                        Ver detalles

                    </a>

                    <a
                        href="https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(`Hola, deseo cotizar el producto: ${item.nombre}`)}"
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