<?php

// Servicio de gestión de plantas.

include_once './base/appServiceBase.php';

class planta_SERVICE extends appServiceBase {

    public $modelo;

    function __construct() {
        parent::__construct();
    }

    function inicializarRest() {

        $this->listaAtributos = array(
            'id_edificio',
            'id_planta',
            'nom_planta',
            'superf_total',
            'superf_usable',
            'anho_acad_planta'
        );

        $this->listaAtributosSelect = array(
            'id_edificio',
            'id_planta',
            'nom_planta',
            'superf_total',
            'superf_usable',
            'anho_acad_planta'
        );

        $this->notnull = array(
            'ADD' => array(
                'id_edificio',
                'nom_planta',
                'superf_total',
                'superf_usable',
                'anho_acad_planta'
            ),
            'EDIT' => array(
                'id_edificio',
                'id_planta',
                'nom_planta',
                'superf_total',
                'superf_usable',
                'anho_acad_planta'
            ),
            'DELETE' => array(
                'id_edificio',
                'id_planta'
            )
        );

        $this->modelo = $this->crearModelOne('planta');
    }

    /**
     * Obtiene un edificio por su identificador.
     */
    function obtenerEdificio($idEdificio) {

        include_once './base/mapping.php';

        $map = new mapping('edificio');

        $sql = "
            SELECT id_edificio, anho_acad_edificio
            FROM edificio
            WHERE id_edificio = ".intval($idEdificio);

        return $map->lanzarqueryconresults($sql);
    }

    /**
     * Obtiene una planta mediante su clave compuesta.
     */
    function obtenerPlanta($idEdificio, $idPlanta) {

        include_once './base/mapping.php';

        $map = new mapping('planta');

        $sql = "
            SELECT *
            FROM planta
            WHERE id_edificio = ".intval($idEdificio)."
            AND id_planta = ".intval($idPlanta);

        return $map->lanzarqueryconresults($sql);
    }

    /**
     * Valida los datos de una planta y comprueba su año académico.
     */
    function validarDatosPlanta($edificio) {

        $nombre = trim($_POST['nom_planta'] ?? '');
        $anho = trim($_POST['anho_acad_planta'] ?? '');
        $superficieTotal = trim((string)($_POST['superf_total'] ?? ''));
        $superficieUtil = trim((string)($_POST['superf_usable'] ?? ''));

        // Validar nombre.
        if ($nombre === '') {
            return array(
                'ok' => false,
                'code' => 'PLANT_NAME_REQUIRED',
                'message' => 'Debes introducir el nombre de la planta.'
            );
        }

        $longitudNombre = function_exists('mb_strlen')
            ? mb_strlen($nombre, 'UTF-8')
            : strlen($nombre);

        if ($longitudNombre < 3 || $longitudNombre > 100) {
            return array(
                'ok' => false,
                'code' => 'PLANT_NAME_LENGTH',
                'message' => 'El nombre debe tener entre 3 y 100 caracteres.'
            );
        }

        if (!preg_match("/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 .,'ºª\/-]+$/u", $nombre)) {
            return array(
                'ok' => false,
                'code' => 'PLANT_NAME_FORMAT',
                'message' => 'El nombre contiene caracteres no permitidos.'
            );
        }

        // Validar año académico.
        if (!preg_match('/^(\d{4})-(\d{4})$/', $anho, $coincidencia)) {
            return array(
                'ok' => false,
                'code' => 'PLANT_YEAR_FORMAT',
                'message' => 'El año académico debe tener el formato AAAA-AAAA.'
            );
        }

        $inicio = intval($coincidencia[1]);
        $fin = intval($coincidencia[2]);

        if ($inicio < date("Y")) {
            return array(
                'ok' => false,
                'code' => 'PLANT_YEAR_MIN',
                'message' => 'El año académico debe comenzar en el año actual o posteriormente.'
            );
        }

        if ($fin !== $inicio + 1) {
            return array(
                'ok' => false,
                'code' => 'PLANT_YEAR_CONSECUTIVE',
                'message' => 'El segundo año debe ser consecutivo al primero.'
            );
        }

        // Validar superficies.
        $regexSuperficie = '/^\d+(\.\d{1,2})?$/';

        if (
            !preg_match($regexSuperficie, $superficieTotal) ||
            !preg_match($regexSuperficie, $superficieUtil)
        ) {
            return array(
                'ok' => false,
                'code' => 'PLANT_SURFACE_FORMAT',
                'message' => 'Introduce superficies válidas con hasta dos decimales.'
            );
        }

        $total = floatval($superficieTotal);
        $util = floatval($superficieUtil);

        if ($total <= 0 || $util <= 0) {
            return array(
                'ok' => false,
                'code' => 'PLANT_SURFACE_MIN',
                'message' => 'Las superficies deben ser mayores que cero.'
            );
        }

        if ($total > 99999.99 || $util > 99999.99) {
            return array(
                'ok' => false,
                'code' => 'PLANT_SURFACE_MAX',
                'message' => 'La superficie supera el máximo permitido.'
            );
        }

        if ($util > $total) {
            return array(
                'ok' => false,
                'code' => 'PLANT_SURFACE_RELATION',
                'message' => 'La superficie útil no puede superar la superficie total.'
            );
        }

        // Comprobar que el año coincide con el del edificio.
        if (
            !isset($edificio['anho_acad_edificio']) ||
            $anho !== $edificio['anho_acad_edificio']
        ) {
            return array(
                'ok' => false,
                'code' => 'PLANT_YEAR_MISMATCH',
                'message' => 'El año académico de la planta debe coincidir con el del edificio.'
            );
        }

        return array(
            'ok' => true,
            'datos' => array(
                'nom_planta' => $nombre,
                'superf_total' => $superficieTotal,
                'superf_usable' => $superficieUtil,
                'anho_acad_planta' => $anho
            )
        );
    }

    /**
     * Crea una planta.
     */
    function ADD() {

        $idEdificio = isset($_POST['id_edificio'])
            ? intval($_POST['id_edificio'])
            : 0;

        if ($idEdificio <= 0) {
            return array(
                'ok' => false,
                'code' => 'INVALID_BUILDING'
            );
        }

        $resultadoEdificio = $this->obtenerEdificio($idEdificio);

        if (!$resultadoEdificio['ok']) {
            return $resultadoEdificio;
        }

        if (empty($resultadoEdificio['resource'])) {
            return array(
                'ok' => false,
                'code' => 'INVALID_BUILDING',
                'message' => 'El edificio seleccionado no existe.'
            );
        }

        $edificio = $resultadoEdificio['resource'][0];

        // Validar datos de la planta.
        $validacion = $this->validarDatosPlanta($edificio);

        if (!$validacion['ok']) {
            return $validacion;
        }

        // Preparar los datos para el modelo.
        $this->modelo->valores = array(
            'id_edificio' => $idEdificio,
            'nom_planta' => $validacion['datos']['nom_planta'],
            'superf_total' => $validacion['datos']['superf_total'],
            'superf_usable' => $validacion['datos']['superf_usable'],
            'anho_acad_planta' => $validacion['datos']['anho_acad_planta']
        );

        // El modelo genera id_planta y realiza la inserción.
        return $this->modelo->ADD();
    }

    /**
     * Modifica una planta.
     */
    function EDIT() {

        $idEdificio = isset($_POST['id_edificio'])
            ? intval($_POST['id_edificio'])
            : 0;

        $idPlanta = isset($_POST['id_planta'])
            ? intval($_POST['id_planta'])
            : 0;

        if ($idEdificio <= 0 || $idPlanta <= 0) {
            return array(
                'ok' => false,
                'code' => 'INVALID_PLANT_ID'
            );
        }

        // Comprobar que la planta existe.
        $resultadoPlanta = $this->obtenerPlanta(
            $idEdificio,
            $idPlanta
        );

        if (!$resultadoPlanta['ok']) {
            return $resultadoPlanta;
        }

        if (empty($resultadoPlanta['resource'])) {
            return array(
                'ok' => false,
                'code' => 'PLANT_NOT_FOUND'
            );
        }

        $plantaOriginal = $resultadoPlanta['resource'][0];

        // Impedir que se cambie el edificio de la planta.
        if (
            intval($plantaOriginal['id_edificio']) !== $idEdificio
        ) {
            return array(
                'ok' => false,
                'code' => 'BUILDING_CANNOT_CHANGE'
            );
        }

        // Obtener el edificio para comprobar su año académico.
        $resultadoEdificio = $this->obtenerEdificio($idEdificio);

        if (!$resultadoEdificio['ok']) {
            return $resultadoEdificio;
        }

        if (empty($resultadoEdificio['resource'])) {
            return array(
                'ok' => false,
                'code' => 'INVALID_BUILDING'
            );
        }

        $edificio = $resultadoEdificio['resource'][0];

        // Validar los datos modificados.
        $validacion = $this->validarDatosPlanta($edificio);

        if (!$validacion['ok']) {
            return $validacion;
        }

        // Preparar los datos para el modelo.
        $this->modelo->valores = array(
            'id_edificio' => $idEdificio,
            'id_planta' => $idPlanta,
            'nom_planta' => $validacion['datos']['nom_planta'],
            'superf_total' => $validacion['datos']['superf_total'],
            'superf_usable' => $validacion['datos']['superf_usable'],
            'anho_acad_planta' => $validacion['datos']['anho_acad_planta']
        );

        return $this->modelo->EDIT();
    }

    /**
     * Elimina una planta.
     */
    function DELETE() {
        $idEdificio = isset($_POST['id_edificio'])
            ? intval($_POST['id_edificio'])
            : 0;

        $idPlanta = isset($_POST['id_planta'])
            ? intval($_POST['id_planta'])
            : 0;
        if ($idEdificio <= 0 || $idPlanta <= 0) {
            return array(
                'ok' => false,
                'code' => 'INVALID_PLANT_ID'
            );
        }

        // Comprobar que la planta existe.
        $resultadoPlanta = $this->obtenerPlanta(
            $idEdificio,
            $idPlanta
        );

        if (!$resultadoPlanta['ok']) {
            return $resultadoPlanta;
        }

        if (empty($resultadoPlanta['resource'])) {
            return array(
                'ok' => false,
                'code' => 'PLANT_NOT_FOUND'
            );
        }

        // Eliminar utilizando la clave compuesta.
        $this->modelo->valores = array(
            'id_edificio' => $idEdificio,
            'id_planta' => $idPlanta
        );

        return $this->modelo->DELETE();
    }

}

?>
