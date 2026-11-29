/****************************************************************/
/* Archivo: plantas.js                                          */
/* Descripción: Clase de pruebas de la entidad plantas.         */
/* Define las validaciones de cada campo del formulario         */
/* de plantas para las acciones ADD, EDIT y SEARCH, que         */
/* ejecuta data.js con las pruebas de test-frontend.js.         */
/* Tecnología: JavaScript nativo (ES11).                        */
/****************************************************************/

class plantas extends Entidad_Abstracta {

    constructor(modo) {
        super(modo);
        this.entidad = 'plantas';
    }


    // ============================================================
    // FORMULARIO DE PRUEBAS
    // ============================================================

    cargar_formulario_html(id) {

        document.getElementById(id).innerHTML =
            '<input type="text" id="nombre_planta" name="nombre_planta" value="">' +
            '<input type="text" id="anho_academico_planta" name="anho_academico_planta" value="">' +
            '<input type="text" id="superficie_total_planta" name="superficie_total_planta" value="">' +
            '<input type="text" id="superficie_usable_planta" name="superficie_usable_planta" value="">';
    }


    // ============================================================
    // VALIDACIONES ADD
    // ============================================================

    ADD_nombre_planta_validation() {

        const r = REGLAS_CAMPOS.planta.nombre_planta;

        return this._vt(
            'nombre_planta',
            r.min,
            r.max,
            r.regex
        );
    }


    ADD_anho_academico_planta_validation() {

        const r = REGLAS_CAMPOS.planta.anho_academico_planta;
        const valor = this._valorCampo('anho_academico_planta');

        // Validar tamaño y formato.
        const resultado = this._vt(
            'anho_academico_planta',
            r.min,
            r.max,
            r.regex
        );

        if (resultado !== true) return resultado;

        // Validar consecutividad de los años.
        const resultadoAnho = this._validarAnhoAcademico(valor);

        if (resultadoAnho !== null) {
            return this._resultado('anho_academico_planta', resultadoAnho);
        }

        // El año académico debe comenzar en 2026 o posteriormente.
        const anhoInicio = Number(valor.substring(0, 4));

        if (anhoInicio < 2026) {
            return this._resultado('anho_academico_planta', 'format');
        }

        return true;
    }


    ADD_superficie_total_planta_validation() {

        const r = REGLAS_CAMPOS.planta.superficie_total;
        const valorTexto = this._valorCampo('superficie_total_planta');

        // Comprobamos los límites numéricos antes del formato.
        if (
            valorTexto !== '' &&
            /^\d+(\.\d+)?$/.test(valorTexto)
        ) {
            const valor = Number(valorTexto);

            if (valor < 0.01) {
                return this._resultado('superficie_total_planta', 'min_value');
            }

            if (valor > 99999.99) {
                return this._resultado('superficie_total_planta', 'max_value');
            }
        }

        // Comprobamos el formato con las reglas comunes.
        return this._vn(
            'superficie_total_planta',
            r.regex
        );
    }


    ADD_superficie_usable_planta_validation() {

        const r = REGLAS_CAMPOS.planta.superficie_usable;
        const valorTexto = this._valorCampo('superficie_usable_planta');

        // Comprobamos los límites numéricos antes del formato.
        if (
            valorTexto !== '' &&
            /^\d+(\.\d+)?$/.test(valorTexto)
        ) {
            const valor = Number(valorTexto);

            if (valor < 0.01) {
                return this._resultado('superficie_usable_planta', 'min_value');
            }

            if (valor > 99999.99) {
                return this._resultado('superficie_usable_planta', 'max_value');
            }
        }

        // Comprobamos el formato con las reglas comunes.
        const resultado = this._vn(
            'superficie_usable_planta',
            r.regex
        );

        if (resultado !== true) return resultado;

        // La superficie usable no puede superar la superficie total.
        const superficieTotal = this._valorCampo('superficie_total_planta');

        const valor = Number(valorTexto);

        if (
            superficieTotal !== '' &&
            valor > Number(superficieTotal)
        ) {
            return this._resultado('superficie_usable_planta', 'format');
        }

        return true;
    }


    // ============================================================
    // VALIDACIONES EDIT (mismas reglas que ADD)
    // ============================================================

    EDIT_nombre_planta_validation() {
        return this.ADD_nombre_planta_validation();
    }

    EDIT_anho_academico_planta_validation() {
        return this.ADD_anho_academico_planta_validation();
    }

    EDIT_superficie_total_planta_validation() {
        return this.ADD_superficie_total_planta_validation();
    }

    EDIT_superficie_usable_planta_validation() {
        return this.ADD_superficie_usable_planta_validation();
    }


    // ============================================================
    // VALIDACIONES SEARCH
    // ============================================================

    SEARCH_nombre_planta_validation() {

        const r = REGLAS_CAMPOS.planta.nombre_planta;

        return this._vts(
            'nombre_planta',
            r.max,
            r.regex
        );
    }


    SEARCH_anho_academico_planta_validation() {

        const r = REGLAS_CAMPOS.planta.anho_academico_planta;

        return this._vts(
            'anho_academico_planta',
            r.max,
            r.regexBusqueda
        );
    }


    SEARCH_superficie_total_planta_validation() {

        const r = REGLAS_CAMPOS.planta.superficie_total;
        const valor = this._valorCampo('superficie_total_planta');

        // Comprobamos primero el límite máximo.
        if (
            valor !== '' &&
            /^\d+(\.\d+)?$/.test(valor) &&
            Number(valor) > 99999.99
        ) {
            return this._resultado('superficie_total_planta', 'max_value');
        }

        return this._vns(
            'superficie_total_planta',
            r.regex
        );
    }


    SEARCH_superficie_usable_planta_validation() {

        const r = REGLAS_CAMPOS.planta.superficie_usable;
        const valor = this._valorCampo('superficie_usable_planta');

        // Comprobamos primero el límite máximo.
        if (
            valor !== '' &&
            /^\d+(\.\d+)?$/.test(valor) &&
            Number(valor) > 99999.99
        ) {
            return this._resultado('superficie_usable_planta', 'max_value');
        }

        return this._vns(
            'superficie_usable_planta',
            r.regex
        );
    }

}
