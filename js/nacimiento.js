function updateDisplay(element, title, desc, img, link) { // Añadimos 'link' aquí
    const titleElement = document.getElementById('mainTitle');
    const descElement = document.getElementById('mainDesc');
    const bgElement = document.getElementById('heroBg');
    const btnElement = document.getElementById('btnDinamico'); // Referencia al botón
    const allCards = document.querySelectorAll('.poster-card');

    // 2. Efecto visual de "Salida"
    titleElement.style.opacity = "0";
    descElement.style.opacity = "0";
    bgElement.style.opacity = "0.3";

    setTimeout(() => {
        // 3. Cambiamos el contenido
        titleElement.innerText = title;
        descElement.innerText = desc;

        // CAMBIO DINÁMICO DEL LINK
        if (btnElement && link) {
            btnElement.href = link;
        }

        if (img && img !== 'URL_IMAGEN') {
            bgElement.style.backgroundImage = `url('${img}')`;
        }

        // 4. Efecto visual de "Entrada"
        titleElement.style.opacity = "1";
        descElement.style.opacity = "1";
        bgElement.style.opacity = "1";

        // 5. Actualizar tarjeta activa
        allCards.forEach(card => card.classList.remove('active'));
        element.classList.add('active');

    }, 300);
}

// --- El resto de tu código del slider (Mousedown, etc.) se queda igual ---
const slider = document.querySelector('.season-carousel');
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});
slider.addEventListener('mouseleave', () => { isDown = false; });
slider.addEventListener('mouseup', () => { isDown = false; });
slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;
    slider.scrollLeft = scrollLeft - walk;
});