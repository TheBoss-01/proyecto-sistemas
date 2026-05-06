# System Patterns: Arquitectura y Reglas Técnicas

Este documento define los patrones de diseño y las reglas de implementación para garantizar un código limpio, mantenible y predecible.

## Arquitectura de Referencia

La aplicación sigue un patrón de separación de responsabilidades estricto entre la interfaz y la lógica de negocio.

### 1. Componentes (components.js)
Este archivo es la "fábrica" de la interfaz. Debe cumplir las siguientes reglas:
- **Funciones Puras:** Todas las funciones deben ser puras. Dado un conjunto de datos (props), siempre deben devolver el mismo HTML.
- **Sin Estado (Stateless):** Los componentes no deben manejar variables de estado internas.
- **Sin Lógica de Eventos:** No se permiten `addEventListener` ni lógica de manejo de clics dentro de este archivo. Los componentes solo devuelven la estructura HTML (strings o nodos DOM).
- **Responsabilidad:** Únicamente definir la representación visual de la aplicación.

### 2. Orquestador de Lógica (app.js)
Este archivo es el cerebro de la aplicación. Sus responsabilidades incluyen:
- **Gestión del Estado:** Mantener la puntuación, la pregunta actual y el progreso del usuario.
- **Manejo de Eventos:** Centralizar la lógica de los clics, envíos de formularios y navegación.
- **Renderizado:** Llamar a las funciones de `components.js` y actualizar el DOM con los resultados.
- **Datos:** Gestión del banco de preguntas y validación de respuestas.

## Reglas de Desarrollo
- **Modularidad:** Mantener las funciones pequeñas y con una única responsabilidad.
- **Nomenclatura:** Usar nombres descriptivos en español para facilitar la comprensión dentro del contexto educativo (ej. `crearTarjetaPregunta`, `validarRespuesta`).
- **Clean Code:** Evitar el uso de variables globales innecesarias; el estado debe estar encapsulado o gestionado de forma centralizada en `app.js`.
