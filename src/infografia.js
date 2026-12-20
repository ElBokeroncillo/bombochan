// Ventana emergente (<dialog>) con la infografía del ranking en /noticias/tendencias/.
// Sin JavaScript, los enlaces «Ver la infografía» abren la imagen directamente en la pestaña.

const dialogo = document.querySelector('#infografia')
const abridores = document.querySelectorAll('[data-abrir-infografia]')

if (dialogo && typeof dialogo.showModal === 'function') {
  abridores.forEach((enlace) => {
    enlace.addEventListener('click', (evento) => {
      evento.preventDefault() // no abrir la imagen en otra página
      dialogo.showModal() // abre el <dialog> como ventana modal (con fondo oscuro)
      document.body.classList.add('overflow-hidden') // la página de detrás no se desplaza
    })
  })

  // Botón «Cerrar»
  dialogo.querySelectorAll('[data-cerrar-infografia]').forEach((boton) => {
    boton.addEventListener('click', () => dialogo.close())
  })

  // Clic en el fondo oscuro (fuera de la ventana) también cierra. La tecla Esc ya cierra por defecto.
  dialogo.addEventListener('click', (evento) => {
    if (evento.target === dialogo) dialogo.close()
  })

  dialogo.addEventListener('close', () => document.body.classList.remove('overflow-hidden'))
}
