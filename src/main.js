
import './style.css'

// Menú desplegable en móvil: muestra u oculta la lista de enlaces.
const boton = document.querySelector('#menu-boton')
const menu = document.querySelector('#menu-principal')

if (boton && menu) {
  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('hidden') === false
    boton.setAttribute('aria-expanded', String(abierto))
  })
}
