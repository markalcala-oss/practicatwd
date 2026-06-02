// Captura de los elementos del DOM necesarios para el menú móvil
const btnMenu = document.getElementById('btn-menu');
const menuMovil = document.getElementById('menu-movil');
const iconHamburger = document.getElementById('icon-hamburger');

// Escuchador de eventos para alternar la visibilidad del menú
btnMenu.addEventListener('click', () => {
  menuMovil.classList.toggle('hidden');
  
  // Cambia dinámicamente el trazado SVG (de barras a "X")
  if (menuMovil.classList.contains('hidden')) {
    iconHamburger.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
  } else {
    iconHamburger.setAttribute('d', 'M6 18L18 6M6 6l12 12');
  }
});