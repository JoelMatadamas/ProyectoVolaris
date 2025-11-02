// --- CORRECCIÓN 1: 'imagenes' es un ARRAY y tiene contenido ---
// Agrega aquí las rutas a todas tus imágenes
let imagenes = [
    "https://cms.volaris.com/globalassets/startpage/fondo-ibe/3_miercoles/mx_es_dic_home.jpg", // Esta es la imagen 0
    "https://cms.volaris.com/globalassets/startpage/fondo-ibe/3_miercoles/mx_es_29oct_vclub_home.jpg", // Esta es la imagen 1
    "https://cms.volaris.com/globalassets/startpage/fondo-ibe/0_yavas/yavas_rotacion_volaris_inclusive_octubre25-1.jpg" // Esta es la imagen 2
];

let atras = document.getElementById("atras");
let adelante = document.getElementById("adelante");

let imagen = document.getElementById("img"); 
let puntos = document.getElementById("puntos");

let actual = 0; 

atras.addEventListener('click', function(){
    actual -= 1;
    
    if (actual < 0){
        actual = imagenes.length - 1;
    }
    
    imagen.innerHTML = `<img class="img" src="${imagenes[actual]}" alt="imagen carrusel" loading="lazy">`;
    positionCarrusel();
});

adelante.addEventListener('click', function(){
    actual += 1;
    
    if (actual == imagenes.length){
        actual = 0;
    }
    
    imagen.innerHTML = `<img class="img" src="${imagenes[actual]}" alt="imagen carrusel" loading="lazy">`;
    
    positionCarrusel(); 
});

function positionCarrusel(){
    puntos.innerHTML = ""; 
    for (let i = 0; i < imagenes.length; i++){
        if(i == actual){
            puntos.innerHTML += `<p class="bold"></p>`;
        }
        else{
            puntos.innerHTML += `<p></p>`;
        }
    }
}

positionCarrusel();



// Abre automáticamente los details en desktop (>768px)
function manejarFooterResponsive() {
    const footerDetails = document.querySelectorAll('.footer-columna[open], .footer-columna:not([open])');
    const esDesktop = window.innerWidth > 768;

    footerDetails.forEach(detail => {
        if (detail.tagName === 'DETAILS') {
            if (esDesktop) {
                detail.setAttribute('open', ''); // Abierto en desktop
            } else {
                detail.removeAttribute('open'); // Cerrado en móvil
            }
        }
    });
}

// Ejecutar al cargar y al redimensionar
window.addEventListener('load', manejarFooterResponsive);
window.addEventListener('resize', manejarFooterResponsive);

