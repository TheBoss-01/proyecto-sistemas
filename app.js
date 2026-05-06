import { renderQuestionCard, renderScoreBoard, renderImageContext } from './components.js';

/**
 * app.js: Orquestador Central de la Autoescuela de Sistemas.
 * 
 * Este archivo centraliza la lógica de negocio, la gestión del estado 
 * y la interacción con el usuario, delegando la creación de la interfaz
 * a las funciones puras de components.js.
 */

// --- 1. Datos iniciales (Banco de preguntas) ---
const bancoPreguntas = [
    {
        id: 1,
        pregunta: "¿Qué comando se utiliza en la terminal de Linux para listar el contenido de un directorio?",
        opciones: ["dir", "ls", "list", "show"],
        correcta: 1,
        contexto: "El comando 'ls' (list) es fundamental en sistemas Unix/Linux."
    },
    {
        id: 2,
        pregunta: "¿Cuál es el comando equivalente en Windows (CMD) para crear una nueva carpeta?",
        opciones: ["newdir", "create", "mkdir", "folder"],
        correcta: 2,
        contexto: "Tanto en Windows como en Linux, 'mkdir' (make directory) es el estándar."
    },
    {
        id: 3,
        pregunta: "¿Qué comando permite cambiar el directorio actual de trabajo en Windows y Linux?",
        opciones: ["move", "chdir", "go", "cd"],
        correcta: 3,
        contexto: "'cd' (change directory) es un comando universal en la mayoría de shells."
    }
];

// --- 2. Estado interno de la aplicación ---
const estado = {
    indicePregunta: 0,
    puntosAciertos: 0,
    puntosFallos: 0,
    finalizado: false
};

// --- 3. Funciones de Orquestación y Renderizado ---

/**
 * Actualiza la interfaz principal inyectando el HTML de los componentes.
 */
const renderizarApp = () => {
    const contenedorPrincipal = document.getElementById('app');
    
    if (estado.finalizado) {
        mostrarPantallaFinal(contenedorPrincipal);
        return;
    }

    const preguntaActual = bancoPreguntas[estado.indicePregunta];

    // Llamamos a los componentes puros para obtener el HTML
    const htmlMarcador = renderScoreBoard(estado.puntosAciertos, estado.puntosFallos);
    const htmlTarjeta = renderQuestionCard(preguntaActual.pregunta, preguntaActual.opciones);
    
    // Inyectamos el HTML en el contenedor
    contenedorPrincipal.innerHTML = `
        <header class="app-header">
            <h1 class="premium-title">Entrenamiento de Comandos</h1>
        </header>
        <section class="game-container">
            ${htmlMarcador}
            ${htmlTarjeta}
        </section>
    `;

    // Centralizamos el manejo de eventos tras el renderizado
    conectarEventos();
};

/**
 * Configura los event listeners de forma centralizada.
 */
const conectarEventos = () => {
    const botonesOpcion = document.querySelectorAll('.option-card');
    
    botonesOpcion.forEach(boton => {
        boton.onclick = (e) => {
            const indexSeleccionado = parseInt(boton.getAttribute('data-index'));
            procesarRespuesta(indexSeleccionado);
        };
    });
};

/**
 * Maneja la lógica de validación y progresión.
 */
const procesarRespuesta = (indiceSeleccionado) => {
    const preguntaActual = bancoPreguntas[estado.indicePregunta];

    if (indiceSeleccionado === preguntaActual.correcta) {
        estado.puntosAciertos++;
    } else {
        estado.puntosFallos++;
    }

    // Lógica de avance
    if (estado.indicePregunta < bancoPreguntas.length - 1) {
        estado.indicePregunta++;
    } else {
        estado.finalizado = true;
    }

    // Re-renderizamos para reflejar el nuevo estado
    renderizarApp();
};

/**
 * Renderiza la vista de resultados finales.
 */
const mostrarPantallaFinal = (contenedor) => {
    const htmlMarcadorFinal = renderScoreBoard(estado.puntosAciertos, estado.puntosFallos);
    
    contenedor.innerHTML = `
        <div class="final-screen animate-fade-in">
            <div class="glass-panel">
                <h2>¡Entrenamiento Completado!</h2>
                <p>Has finalizado el bloque de Comandos de Sistemas.</p>
                <div style="margin: 2rem 0;">
                    ${htmlMarcadorFinal}
                </div>
                <button id="btn-reiniciar" class="option-card" style="justify-content: center; background: var(--primary);">
                    Volver a Intentar
                </button>
            </div>
        </div>
    `;

    document.getElementById('btn-reiniciar').onclick = reiniciarTest;
};

const reiniciarTest = () => {
    estado.indicePregunta = 0;
    estado.puntosAciertos = 0;
    estado.puntosFallos = 0;
    estado.finalizado = false;
    renderizarApp();
};

// --- 4. Inicialización ---
document.addEventListener('DOMContentLoaded', renderizarApp);
