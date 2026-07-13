
document.addEventListener("DOMContentLoaded", () => {
 alert("Bienvenido a mi Portafolio ");
    // --- 1. MODO CLARO / OSCURO ---
    const botonTema = document.getElementById("btn-modo-oscuro");
    const elementoHtml = document.documentElement; // Selecciona la etiqueta <html>

    // Verificar si ya había un tema guardado
    const temaGuardado = localStorage.getItem("tema-portafolio");
    if (temaGuardado === "dark") {
        elementoHtml.setAttribute("data-bs-theme", "dark");
        if(botonTema) botonTema.textContent = "☀️ Modo Claro";
    }

    // Evento del botón
    if (botonTema) {
        botonTema.addEventListener("click", () => {
            const temaActual = elementoHtml.getAttribute("data-bs-theme");
            
            if (temaActual === "dark") {
                elementoHtml.setAttribute("data-bs-theme", "light");
                localStorage.setItem("tema-portafolio", "light");
                botonTema.textContent = "🌙 Modo Oscuro";
            } else {
                elementoHtml.setAttribute("data-bs-theme", "dark");
                localStorage.setItem("tema-portafolio", "dark");
                botonTema.textContent = "☀️ Modo Claro";
            }
        });
    }

   
});