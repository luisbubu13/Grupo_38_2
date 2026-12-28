// Si el menú desplegable no cabe en la pantalla, baja la página lo necesario para verlo completo
document.querySelectorAll('.submenu').forEach((submenu) => {
    const contenido = submenu.querySelector('.submenu-contenido');

    submenu.addEventListener('mouseenter', () => {
        const falta = contenido.getBoundingClientRect().bottom - window.innerHeight;

        if (falta > 0) {
            window.scrollBy({ top: Math.ceil(falta), behavior: 'smooth' });
        }
    });
});
