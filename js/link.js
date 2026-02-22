function updateDisplay(elemento, titulo, descripcion, imagen, nuevoLink) {
    // 1. Cambia el texto y la imagen de fondo
    document.getElementById('mainTitle').innerText = titulo;
    document.getElementById('mainDesc').innerText = descripcion;
    document.getElementById('heroBg').style.backgroundImage = "url('" + imagen + "')";

    // 2. CAMBIA EL LINK DEL BOTÓN
    const botonLink = document.getElementById('btnDinamico');
    if (botonLink) {
        botonLink.href = nuevoLink; 
    }

    // 3. Marca la tarjeta como activa
    document.querySelectorAll('.poster-card').forEach(card => card.classList.remove('active'));
    elemento.classList.add('active');
}