// Interactividad de /noticias/: filtro por género de la tabla y botón «Sorpréndeme».
// Sin JavaScript la página sigue funcionando: la tabla se ve entera y estos controles quedan ocultos.

const filas = document.querySelectorAll('tbody tr[data-genero]')

// ---------- 1. Filtro por género ----------
const panelFiltros = document.querySelector('#filtros-genero')
const botones = document.querySelectorAll('[data-filtro]')
const contador = document.querySelector('#filtro-contador')

if (panelFiltros && botones.length && filas.length) {
  panelFiltros.removeAttribute('hidden') // se muestra solo si hay JavaScript

  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      const genero = boton.dataset.filtro
      let visibles = 0

      filas.forEach((fila) => {
        const coincide = genero === 'todos' || fila.dataset.genero === genero
        fila.hidden = !coincide // el atributo hidden oculta la fila
        if (coincide) visibles++
      })

      // aria-pressed indica a los lectores de pantalla qué botón está activo
      botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)))
      contador.textContent = `Mostrando ${visibles} de ${filas.length} animes`
    })
  })
}

// ---------- 2. Botón «Sorpréndeme» ----------
const panelSorpresa = document.querySelector('#sorpresa')
const botonSorpresa = document.querySelector('#sorpresa-boton')
const resultado = document.querySelector('#sorpresa-resultado')

if (panelSorpresa && botonSorpresa && resultado && filas.length) {
  panelSorpresa.removeAttribute('hidden')

  botonSorpresa.addEventListener('click', () => {
    // Elige una fila al azar (de las 50, aunque haya un filtro activo)
    const fila = filas[Math.floor(Math.random() * filas.length)]
    const titulo = fila.querySelector('th').textContent.trim()
    const genero = fila.querySelector('td').textContent.trim()

    const enlace = document.createElement('a')
    enlace.href = `/anime/${fila.dataset.genero}/`
    enlace.className = 'enlace'
    enlace.textContent = `anime de ${genero.toLowerCase()}`

    resultado.textContent = `Prueba con ${titulo} (${genero}). Más en `
    resultado.append(enlace, '.')
  })
}
