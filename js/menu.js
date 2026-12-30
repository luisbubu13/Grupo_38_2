const menu = document.querySelector('.menu');
const boton = menu.querySelector('.menu-boton');
const opciones = menu.querySelector('.menu-opciones');
const submenu = menu.querySelector('.submenu');
const contenido = submenu.querySelector('.submenu-contenido');

// Si lo que se abrió no cabe en la pantalla, baja la página lo necesario para verlo completo
function mostrarCompleto(elemento) {
    const falta = elemento.getBoundingClientRect().bottom - window.innerHeight;

    if (falta > 0) {
        window.scrollBy({ top: Math.ceil(falta), behavior: 'smooth' });
    }
}

// Compu: al pasar el cursor por "Secciones"
submenu.addEventListener('mouseenter', () => mostrarCompleto(contenido));

// Celular y tablet: el botón abre y cierra el menú
boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', abierto);

    if (abierto) {
        mostrarCompleto(opciones);
    }
});

// Celular y tablet: tocar "Secciones" muestra u oculta la lista
submenu.querySelector('a').addEventListener('click', () => {
    if (submenu.classList.toggle('abierto')) {
        mostrarCompleto(opciones);
    }
});
