import { renderQuestionCard, renderScoreBoard, renderImageContext } from './components.js';

/**
 * App.js: Orquestador de Lógica
 * - Gestión de estado
 * - Manejo de eventos
 * - Renderizado reactivo (manual)
 */

// 1. Banco de Preguntas (Simulado)
const BANCO_PREGUNTAS = [
    {
        id: 1,
        pregunta: "¿Cuál es la función principal de la Memoria Cache en un procesador?",
        opciones: [
            "Almacenar permanentemente los archivos del sistema operativo.",
            "Reducir el tiempo de acceso a los datos de la memoria principal.",
            "Gestionar la comunicación con los dispositivos periféricos.",
            "Realizar cálculos aritméticos complejos a alta velocidad."
        ],
        correcta: 1,
        imagen: "https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 2,
        pregunta: "En el modelo OSI, ¿en qué capa operan los switches de Capa 2?",
        opciones: [
            "Capa Física (1)",
            "Capa de Red (3)",
            "Capa de Enlace de Datos (2)",
            "Capa de Transporte (4)"
        ],
        correcta: 2
    },
    {
        id: 3,
        pregunta: "¿Qué comando se utiliza en sistemas Linux para cambiar los permisos de un archivo?",
        opciones: [
            "chown",
            "chmod",
            "ps -aux",
            "mkdir"
        ],
        correcta: 1
    }
];

// 2. Estado de la Aplicación
let estado = {
    preguntaActualIdx: 0,
    aciertos: 0,
    fallos: 0,
    quizCompletado: false
};

// 3. Selectores
const appContainer = document.getElementById('app');

// 4. Funciones de Renderizado
const render = () => {
    if (estado.quizCompletado) {
        renderFinal();
        return;
    }

    const data = BANCO_PREGUNTAS[estado.preguntaActualIdx];
    
    // Generamos el HTML combinando componentes
    const scoreBoardHTML = renderScoreBoard(estado.aciertos, estado.fallos);
    const questionHTML = renderQuestionCard(data.pregunta, data.opciones);
    const imageHTML = data.imagen ? renderImageContext(data.imagen) : '';

    // Inyectamos en el DOM
    appContainer.innerHTML = `
        ${scoreBoardHTML}
        ${imageHTML}
        ${questionHTML}
    `;

    // Vinculamos eventos a las nuevas opciones
    setupListeners();
};

const renderFinal = () => {
    appContainer.innerHTML = `
        <div class="glass-panel animate-fade-in" style="text-align: center; padding: 3rem;">
            <h1 style="font-size: 2.5rem; margin-bottom: 1rem;">¡Test Finalizado!</h1>
            ${renderScoreBoard(estado.aciertos, estado.fallos)}
            <button id="restart-btn" class="option-card" style="margin-top: 2rem; justify-content: center; background: var(--primary);">
                Reiniciar Entrenamiento
            </button>
        </div>
    `;
    
    document.getElementById('restart-btn').addEventListener('click', () => {
        estado = { preguntaActualIdx: 0, aciertos: 0, fallos: 0, quizCompletado: false };
        render();
    });
};

// 5. Manejo de Lógica y Eventos
const setupListeners = () => {
    const buttons = document.querySelectorAll('.option-card');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const indexSeleccionado = parseInt(btn.dataset.index);
            const preguntaActual = BANCO_PREGUNTAS[estado.preguntaActualIdx];

            validarRespuesta(indexSeleccionado, preguntaActual.correcta);
        });
    });
};

const validarRespuesta = (seleccion, correcta) => {
    if (seleccion === correcta) {
        estado.aciertos++;
    } else {
        estado.fallos++;
    }

    // Avanzar o terminar
    if (estado.preguntaActualIdx < BANCO_PREGUNTAS.length - 1) {
        estado.preguntaActualIdx++;
        render();
    } else {
        estado.quizCompletado = true;
        render();
    }
};

// Inicialización
document.addEventListener('DOMContentLoaded', render);
