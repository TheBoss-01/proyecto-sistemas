/**
 * Componentes de la interfaz para la Autoescuela de Sistemas.
 * 
 * Arquitectura:
 * - Funciones Puras: Basadas estrictamente en props.
 * - Sin Estado: No manejan variables internas.
 * - Sin Side-effects: No modifican el DOM ni añaden event listeners.
 * - HTML Puro: Devuelven strings de HTML para ser inyectados por el orquestador.
 */

/**
 * Renderiza una tarjeta de pregunta con un diseño premium y moderno.
 * @param {string} pregunta - El enunciado de la pregunta de sistemas.
 * @param {string[]} opciones - Lista de opciones de respuesta.
 * @returns {string} Fragmento HTML de la tarjeta.
 */
export const renderQuestionCard = (pregunta, opciones) => {
    if (!pregunta || !opciones || opciones.length === 0) return '';

    const optionsHTML = opciones
        .map((opcion, index) => `
            <button class="option-card" data-index="${index}" aria-label="Opción ${index + 1}">
                <div class="option-indicator">${String.fromCharCode(65 + index)}</div>
                <div class="option-content">${opcion}</div>
                <div class="option-hover-effect"></div>
            </button>
        `)
        .join('');

    return `
        <div class="question-container animate-fade-in">
            <div class="question-card">
                <div class="question-header">
                    <span class="badge">Sistemas Informáticos</span>
                    <h2 class="question-text">${pregunta}</h2>
                </div>
                <div class="options-grid">
                    ${optionsHTML}
                </div>
            </div>
        </div>
    `;
};

/**
 * Renderiza el marcador de resultados con estadísticas visuales.
 * @param {number} aciertos - Número de respuestas correctas.
 * @param {number} fallos - Número de respuestas incorrectas.
 * @returns {string} Fragmento HTML del marcador.
 */
export const renderScoreBoard = (aciertos, fallos) => {
    const total = aciertos + fallos;
    const ratio = total === 0 ? 0 : Math.round((aciertos / total) * 100);
    
    return `
        <div class="scoreboard-container glass-panel">
            <div class="stat-box success">
                <div class="stat-icon">✓</div>
                <div class="stat-info">
                    <span class="stat-value">${aciertos}</span>
                    <span class="stat-label">Aciertos</span>
                </div>
            </div>
            
            <div class="stat-box danger">
                <div class="stat-icon">✕</div>
                <div class="stat-info">
                    <span class="stat-value">${fallos}</span>
                    <span class="stat-label">Fallos</span>
                </div>
            </div>
            
            <div class="stat-box neutral">
                <div class="stat-icon">％</div>
                <div class="stat-info">
                    <span class="stat-value">${ratio}%</span>
                    <span class="stat-label">Precisión</span>
                </div>
            </div>

            <div class="performance-bar-bg">
                <div class="performance-bar-fill" style="width: ${ratio}%"></div>
            </div>
        </div>
    `;
};

/**
 * Renderiza un contenedor para imágenes de contexto técnico.
 * @param {string} url - La URL de la imagen a mostrar.
 * @returns {string} Fragmento HTML del contenedor de imagen.
 */
export const renderImageContext = (url) => {
    if (!url) return '';

    return `
        <div class="image-context-wrapper animate-slide-up">
            <div class="image-frame">
                <img src="${url}" alt="Esquema técnico / Contexto" class="context-image" loading="lazy">
                <div class="image-reflection"></div>
            </div>
            <div class="image-caption">
                <i class="icon-info"></i> Imagen de referencia técnica
            </div>
        </div>
    `;
};
