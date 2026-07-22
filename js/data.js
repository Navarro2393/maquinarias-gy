
/*====================================================

        PLANTILLA PARA AGREGAR PRODUCTOS

1. Copia este bloque.
2. Pégalo antes del cierre del arreglo ( ]; ).
3. Cambia los datos.
4. Guarda.
5. Listo.

=====================================================*/

/*

{
    id:0,
    nombre:"",
    categoria:"",
    descripcion:"",
    imagen:"img/productos/",
    marca:"",
    stock:"Disponible",

    especificaciones:{

        motor:"",
        potencia:"",
        combustible:"",
        peso:"",
        garantia:"12 meses"

    }

},

*/
/*========================================

        BASE DE DATOS PRODUCTOS

=========================================*/

const PRODUCTOS = [

    /*========================================
                JARDINERÍA
    =========================================*/

    {

        id: 1,

        categoria: "Jardinería",

        nombre: "Carro Corta Césped",

        descripcion: "Ideal para el mantenimiento profesional de jardines y áreas verdes.",

        imagen: "img/productos/cortacesped.jpg",

        galeria:[
        "img/productos/cortacesped.jpg",
        "img/productos/cortacesped.jpg",
        "img/productos/cortacesped.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    {

        id: 2,

        categoria: "Jardinería",

        nombre: "Sopladora",

        descripcion: "Equipo de alta potencia para limpieza de hojas y residuos.",

        imagen: "img/productos/sopladora.jpg",

        galeria:[
        "img/productos/sopladora.jpg",
        "img/productos/sopladora.jpg",
        "img/productos/sopladora.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    {

        id: 3,

        categoria: "Jardinería",

        nombre: "Motoguadaña",

        descripcion: "Excelente rendimiento para el mantenimiento de jardines.",

        imagen: "img/productos/motoguadana.jpg",

        galeria:[
        "img/productos/motoguadana.jpg",
        "img/productos/motoguadana.jpg",
        "img/productos/motoguadana.jpg"
    ],
        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    /*========================================
                AGRICULTURA
    =========================================*/

    {

        id: 4,

        categoria: "Agricultura",

        nombre: "Motocultor",

        descripcion: "Preparación eficiente del terreno para cultivos.",

        imagen: "img/productos/motocultor.jpg",

        galeria:[
        "img/productos/motocultor.jpg",
        "img/productos/motocultor.jpg",
        "img/productos/motocultor.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    {

        id: 5,

        categoria: "Agricultura",

        nombre: "Ahoyadora",

        descripcion: "Ideal para perforaciones agrícolas y forestales.",

        imagen: "img/productos/ahoyadora.jpg",

        galeria:[
        "img/productos/ahoyadora.jpg",
        "img/productos/ahoyadora.jpg",
        "img/productos/ahoyadora.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    /*========================================
                GANADERÍA
    =========================================*/

    {

        id: 6,

        categoria: "Ganadería",

        nombre: "Trituradora de Forraje",

        descripcion: "Equipo para triturar pasto y alimento para ganado.",

        imagen: "img/productos/trituradora.jpg",

        galeria:[
        "img/productos/trituradora.jpg",
        "img/productos/trituradora.jpg",
        "img/productos/trituradora.jpg"
    ],
        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    {

        id: 7,

        categoria: "Ganadería",

        nombre: "Molino de Granos",

        descripcion: "Molino de alto rendimiento para alimentación animal.",

        imagen: "img/productos/molino.jpg",

        galeria:[
        "img/productos/molino.jpg",
        "img/productos/molino.jpg",
        "img/productos/molino.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    /*========================================
                AGROINDUSTRIA
    =========================================*/

    {

        id: 8,

        categoria: "Agroindustria",

        nombre: "Cabezal de Alta Presión",

        descripcion: "Ideal para trabajos de fumigación y limpieza industrial.",

        imagen: "img/productos/cabezal.jpg",

        galeria:[
        "img/productos/cabezal.jpg",
        "img/productos/cabezal.jpg",
        "img/productos/cabezal.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    {

        id: 9,

        categoria: "Agroindustria",

        nombre: "Manguera de Alta Presión",

        descripcion: "Mangueras resistentes para equipos de pulverización.",

        imagen: "img/productos/manguera.jpg",

        galeria:[
        "img/productos/manguera.jpg",
        "img/productos/manguera.jpg",
        "img/productos/manguera.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    /*========================================
                BOMBAS
    =========================================*/

    {

        id: 10,

        categoria: "Bombas",

        nombre: "Motobomba",

        descripcion: "Ideal para riego, construcción y uso agrícola.",

        imagen: "img/productos/motobomba.jpg",

        galeria:[
        "img/productos/motobomba.jpg",
        "img/productos/motobomba.jpg",
        "img/productos/motobomba.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    {

        id: 11,

        categoria: "Bombas",

        nombre: "Bomba de Agua",

        descripcion: "Equipo de alto caudal para abastecimiento de agua.",

        imagen: "img/productos/bombaagua.jpg",

        galeria:[
        "img/productos/bombaagua.jpg",
        "img/productos/bombaagua.jpg",
        "img/productos/bombaagua.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    {

        id: 12,

        categoria: "Bombas",

        nombre: "Tanque Hidroneumático",

        descripcion: "Mantiene una presión constante en sistemas hidráulicos.",

        imagen: "img/productos/tanque.jpg",

        galeria:[
        "img/productos/tanque.jpg",
        "img/productos/tanque.jpg",
        "img/productos/tanque.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    /*========================================
                CONSTRUCCIÓN
    =========================================*/

    {

        id: 13,

        categoria: "Construcción",

        nombre: "Generador Eléctrico",

        descripcion: "Generador de energía para obras y uso industrial.",

        imagen: "img/productos/generador.jpg",

        galeria:[
        "img/productos/generador.jpg",
        "img/productos/generador.jpg",
        "img/productos/generador.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    {

        id: 14,

        categoria: "Construcción",

        nombre: "Rodillo Vibratorio",

        descripcion: "Compactación eficiente para proyectos de construcción.",

        imagen: "img/productos/rodillo.jpg",

        galeria:[
        "img/productos/rodillo.jpg",
        "img/productos/rodillo.jpg",
        "img/productos/rodillo.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },

    {

        id: 15,

        categoria: "Construcción",

        nombre: "Motor Estacionario",

        descripcion: "Motor de alto rendimiento para maquinaria pesada.",

        imagen: "img/productos/motor.jpg",

        galeria:[
        "img/productos/motor.jpg",
        "img/productos/motor.jpg",
        "img/productos/motor.jpg"
    ],

        marca: "G&Y",

        garantia: "12 meses",

        stock: "Disponible"

    },
{
    id:16,
    nombre:"Generador Inverter Gasolinero ",
    categoria:"Construcción",
    descripcion:"Generador inverter a gasolina ideal para obras, hogares, comercios y equipos electrónicos que requieren una energía estable y eficiente.",
    imagen:"img/productos/generador-inverter.jpg",
     galeria:[
        "img/productos/generador-inverter.jpg",
        "img/productos/generador-inverter.jpg",
        "img/productos/generador-inverter.jpg"
    ],
    marca:"G&Y",
    garantia: "12 meses",
    stock:"Disponible",
},
];