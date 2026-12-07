
import { validarFecha, validarTexto } from './validation.js';

/** Muestra un mensaje de error de proceso en la caja de alerta de un formulario. */
export function mostrarErrorFormulario(el, mensaje) {
    if (!el) return;

    el.textContent = mensaje;
    el.hidden = false;
}

/** Oculta y limpia la caja de alerta de error de un formulario. */
export function ocultarErrorFormulario(el) {
    if (!el) return;

    el.textContent = '';
    el.hidden = true;
}

/**
 * Valida un campo de texto.
 *
 * @param {HTMLElement} input
 * @param {Object} regla
 * @param {Object} mensajes
 * @param {boolean} [opcional=false]
 */
export function validarCampoTexto(input, regla, mensajes = {}, opcional = false) {
    if (!input) return true;

    const valor = input.value.trim();

    // Si el campo es opcional y está vacío, es válido.
    if (opcional && !valor) {
        ocultarErrorCampo(input);
        return true;
    }

    // Comprobar expresamente si el campo está vacío.
    if (!valor) {
        const mensaje =
            mensajes.required ||
            mensajes.obligatorio ||
            'Este campo es obligatorio.';

        mostrarErrorCampo(input, mensaje);
        return false;
    }

    // Comprobar el resto de reglas de validación.
    const motivo = validarTexto(valor, regla);

    if (motivo) {
        const mensaje =
            mensajes[motivo] ||
            mensajes.format ||
            'El valor introducido no es válido.';

        mostrarErrorCampo(input, mensaje);
        return false;
    }

    ocultarErrorCampo(input);
    return true;
}

/**
 * Valida un campo de fecha.
 *
 * @param {HTMLElement} input
 * @param {Object} regla
 * @param {Object} mensajes
 */
export function validarCampoFecha(input, regla, mensajes = {}) {
    if (!input) return true;

    const motivo = validarFecha(input.value);

    if (motivo) {
        const mensaje =
            mensajes[motivo] ||
            mensajes.format ||
            'La fecha introducida no es válida.';

        mostrarErrorCampo(input, mensaje);
        return false;
    }

    ocultarErrorCampo(input);
    return true;
}

/**
 * Marca un campo como inválido y muestra su mensaje debajo.
 * Si está dentro de un .input-wrap o .input-group,
 * el mensaje se coloca después del contenedor completo.
 */
export function mostrarErrorCampo(input, mensaje) {
    if (!input) return;

    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');

    const contenedor = input.closest('.input-wrap, .input-group') || input;

    let feedback = contenedor.nextElementSibling;

    if (!feedback || !feedback.classList.contains('invalid-feedback')) {
        feedback = document.createElement('div');
        feedback.className = 'invalid-feedback';
        contenedor.after(feedback);
    }

    feedback.textContent = mensaje || 'El valor introducido no es válido.';
    feedback.hidden = false;
    feedback.style.display = 'block';
}

/** Quita el estado inválido de un campo y limpia su mensaje. */
export function ocultarErrorCampo(input) {
    if (!input) return;

    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');

    const contenedor = input.closest('.input-wrap, .input-group') || input;
    const feedback = contenedor.nextElementSibling;

    if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.textContent = '';
        feedback.style.display = 'none';
    }
}

/** Limpia todos los errores de campo dentro de un formulario. */
export function limpiarErroresCampos(form) {
    if (!form) return;

    form.querySelectorAll('.is-invalid').forEach(el => {
        el.classList.remove('is-invalid');
        el.removeAttribute('aria-invalid');
    });

    form.querySelectorAll('.invalid-feedback').forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
}
