
class espacios extends Entidad_Abstracta {

    constructor(formulario) {
        super(formulario);
        this.entidad = 'espacios';
    }

    // --------------------------------------------------
    // MÉTODOS AUXILIARES
    // --------------------------------------------------

    _reglasEspacio(campo) {
        return REGLAS_CAMPOS.espacio[campo];
    }

    _validarCategoria(campo) {
        const reglas = this._reglasEspacio('cat_espacio');
        const valor = this._valorCampo(campo);

        if (!reglas.valores.includes(valor)) {
            return this._resultado(campo, 'valid');
        }

        return true;
    }

    _validarSuperficieEspacio(campo) {
        const reglas = this._reglasEspacio('superf_espacio');
        const valorTexto = this._valorCampo(campo);

        if (valorTexto === '') {
            return this._resultado(campo, 'empty');
        }

        const valor = Number(valorTexto);

        // Comprobamos los límites numéricos reales.
        if (valor < 0.01) {
            return this._resultado(campo, 'min_value');
        }

        if (valor > 99999.99) {
            return this._resultado(campo, 'max_value');
        }

        // Comprobamos el formato utilizando la expresión regular existente.
        if (!new RegExp(reglas.regex).test(valorTexto)) {
            return this._resultado(campo, 'format');
        }

        // Comprobamos que no supere la superficie usable de la planta.
        const superficieUsable = document.getElementById(
            'superficie_usable_planta'
        );

        if (
            superficieUsable &&
            superficieUsable.value !== '' &&
            valor > Number(superficieUsable.value)
        ) {
            return this._resultado(campo, 'format');
        }

        return true;
    }

    _validarAnhoEspacio(campo) {
        const reglas = this._reglasEspacio('anho_acad_espacio');

        const resultado = this._vt(
            campo,
            reglas.min,
            reglas.max,
            reglas.regex
        );

        if (resultado !== true) {
            return resultado;
        }

        const valor = this._valorCampo(campo);
        const partes = valor.split('-');

        if (partes.length !== 2) {
            return this._resultado(campo, 'format');
        }

        const anhoInicio = Number(partes[0]);
        const anhoFin = Number(partes[1]);

        if (
            anhoInicio < 2026 ||
            anhoFin !== anhoInicio + 1
        ) {
            return this._resultado(campo, 'format');
        }

        return true;
    }

    // --------------------------------------------------
    // NOMBRE DEL ESPACIO
    // --------------------------------------------------

    ADD_nom_espacio_validation() {
        const r = this._reglasEspacio('nom_espacio');

        return this._vt(
            'nom_espacio',
            r.min,
            r.max,
            r.regex
        );
    }

    EDIT_nom_espacio_validation() {
        return this.ADD_nom_espacio_validation();
    }

    SEARCH_nom_espacio_validation() {
        const r = this._reglasEspacio('nom_espacio');

        return this._vts(
            'nom_espacio',
            r.max,
            r.regexBusqueda
        );
    }

    // --------------------------------------------------
    // SUPERFICIE DEL ESPACIO
    // --------------------------------------------------

    ADD_superf_espacio_validation() {
        return this._validarSuperficieEspacio('superf_espacio');
    }

    EDIT_superf_espacio_validation() {
        return this.ADD_superf_espacio_validation();
    }

    SEARCH_superf_espacio_validation() {
        const r = this._reglasEspacio('superf_espacio');

        return this._vns(
            'superf_espacio',
            r.regexBusqueda
        );
    }

    // --------------------------------------------------
    // NÚMERO DE INVENTARIO
    // --------------------------------------------------

    ADD_num_invent_espacio_validation() {
        const r = this._reglasEspacio('num_invent_espacio');

        return this._vt(
            'num_invent_espacio',
            r.min,
            r.max,
            r.regex
        );
    }

    EDIT_num_invent_espacio_validation() {
        return this.ADD_num_invent_espacio_validation();
    }

    SEARCH_num_invent_espacio_validation() {
        const r = this._reglasEspacio('num_invent_espacio');

        return this._vts(
            'num_invent_espacio',
            r.max,
            r.regexBusqueda
        );
    }

    // --------------------------------------------------
    // NÚMERO MÁXIMO DE OCUPANTES
    // --------------------------------------------------

    ADD_num_ocupantes_max_espacio_validation() {
        const campo = 'num_ocupantes_max_espacio';
        const reglas = this._reglasEspacio('num_ocupantes_max');
        const valorTexto = this._valorCampo(campo);

        if (valorTexto === '') {
            return this._resultado(campo, 'empty');
        }

        // Comprobamos el formato.
        if (!new RegExp(reglas.regex).test(valorTexto)) {
            return this._resultado(campo, 'format');
        }

        const valor = Number(valorTexto);

        // Comprobamos los límites numéricos.
        if (valor < 0) {
            return this._resultado(campo, 'min_value');
        }

        if (valor > 1000) {
            return this._resultado(campo, 'max_value');
        }

        return true;
    }

    EDIT_num_ocupantes_max_espacio_validation() {
        return this.ADD_num_ocupantes_max_espacio_validation();
    }

    SEARCH_num_ocupantes_max_espacio_validation() {
        const r = this._reglasEspacio('num_ocupantes_max');

        return this._vns(
            'num_ocupantes_max_espacio',
            r.regexBusqueda
        );
    }

    // --------------------------------------------------
    // CATEGORÍA DEL ESPACIO
    // --------------------------------------------------

    ADD_cat_espacio_validation() {
        return this._validarCategoria('cat_espacio');
    }

    EDIT_cat_espacio_validation() {
        return this.ADD_cat_espacio_validation();
    }

    SEARCH_cat_espacio_validation() {
        return this._validarCategoria('cat_espacio');
    }

    // --------------------------------------------------
    // AÑO ACADÉMICO
    // --------------------------------------------------

    ADD_anho_acad_espacio_validation() {
        return this._validarAnhoEspacio('anho_acad_espacio');
    }

    EDIT_anho_acad_espacio_validation() {
        return this.ADD_anho_acad_espacio_validation();
    }

    SEARCH_anho_acad_espacio_validation() {
        const r = this._reglasEspacio('anho_acad_espacio');

        return this._vts(
            'anho_acad_espacio',
            r.max,
            r.regexBusqueda
        );
    }
}
