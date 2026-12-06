
<?php

// Plantilla para clases Model

include_once './base/modelBase.php';

class espacio_MODEL extends modelBase {

    function __construct() {

        $this->tabla = 'espacio';
        $this->clave = array('id_espacio');
        $this->foraneas = array();
        $this->autoincrement = array('id_espacio');
        $this->unicos = array();

    }

    /**
     * Realiza un SEARCH de espacios con sus ocupaciones.
     * Mantiene filtros y paginación.
     */
    function SEARCH() {

        $map = new mapping($this->tabla);

        // Preparar los filtros de búsqueda.
        $filtros = array();

        foreach ($this->listaAtributos as $atributo) {
            $filtros[$atributo] = isset($this->valores[$atributo])
                ? $this->valores[$atributo]
                : '';
        }

        // Construir las condiciones.
        $condiciones = $map->construirCondicionesWhereLIKE($filtros);

        // Consulta principal con información del edificio y la planta.
        $consultaBase = "
            SELECT
                e.*,
                (
                    SELECT ed.nom_edificio
                    FROM edificio ed
                    WHERE ed.id_edificio = e.id_edificio
                ) AS nom_edificio,
                (
                    SELECT p.nom_planta
                    FROM planta p
                    WHERE p.id_edificio = e.id_edificio
                    AND p.id_planta = e.id_planta
                ) AS nom_planta
            FROM espacio e
            WHERE $condiciones
        ";

        // Obtener el total sin paginación.
        $map->query = "
            SELECT COUNT(*)
            FROM espacio
            WHERE $condiciones
        ";

        $map->get_one_result_from_query();

        if (!$map->feedback['ok']) {
            return $map->feedback;
        }

        $total = (int)$map->feedback['resource'];

        // Aplicar paginación.
        $empieza = max(0, (int)$this->empieza);
        $filasPagina = max(1, (int)$this->filaspagina);

        $map->lanzarqueryconresults(
            $consultaBase . " LIMIT $empieza, $filasPagina"
        );

        $resultado = $map->feedback;

        if (!$resultado['ok']) {
            return $resultado;
        }

        // Si no hay espacios, devolver un array vacío.
        if ($resultado['code'] === 'RECORDSET_VACIO') {
            $resultado['resource'] = array();
        }

        // Añadir un array de ocupaciones a cada espacio.
        if (!empty($resultado['resource'])) {

            $idsEspacios = array();

            foreach ($resultado['resource'] as $espacio) {
                $idsEspacios[] = (int)$espacio['id_espacio'];
            }

            $idsEspacios = implode(',', $idsEspacios);

            // Consultar todas las ocupaciones de los espacios encontrados.
            $consultaOcupaciones = "
                SELECT
                    id_ocupa,
                    id_espacio,
                    tipo_ocupante,
                    hrs_ocupacion,
                    num_dias_ocupacion
                FROM ocupa
                WHERE id_espacio IN ($idsEspacios)
                ORDER BY id_ocupa
            ";

            $resultadoOcupaciones = $map->lanzarqueryconresults(
                $consultaOcupaciones
            );

            if (!$resultadoOcupaciones['ok']) {
                return $resultadoOcupaciones;
            }

            // Inicializar las ocupaciones de cada espacio.
            foreach ($resultado['resource'] as &$espacio) {
                $espacio['ocupaciones'] = array();
            }
            unset($espacio);

            // Asociar cada ocupación con su espacio.
            if (
                $resultadoOcupaciones['code'] !== 'RECORDSET_VACIO'
                && !empty($resultadoOcupaciones['resource'])
            ) {

                foreach ($resultadoOcupaciones['resource'] as $ocupacion) {

                    foreach ($resultado['resource'] as &$espacio) {

                        if (
                            (int)$espacio['id_espacio']
                            === (int)$ocupacion['id_espacio']
                        ) {

                            $espacio['ocupaciones'][] = array(
                                'id_ocupa' => $ocupacion['id_ocupa'],
                                'tipo_ocupante' => $ocupacion['tipo_ocupante'],
                                'hrs_ocupacion' => $ocupacion['hrs_ocupacion'],
                                'num_dias_ocupacion' => $ocupacion['num_dias_ocupacion']
                            );

                            break;
                        }

                    }

                    unset($espacio);
                }
            }
        }

        // Información de paginación y filtros.
        $resultado['total'] = $total;
        $resultado['empieza'] = $empieza;
        $resultado['filas'] = $filasPagina;
        $resultado['criteriosbusqueda'] = $filtros;

        return $resultado;
    }

    /**
     * Devuelve los tipos de ocupante disponibles.
     */
    function SEARCH_TIPOS_OCUPANTE() {

        $map = new mapping('ocupante');

        $consulta = "
            SELECT tipo_ocupante
            FROM ocupante
            ORDER BY tipo_ocupante
        ";

        return $map->lanzarqueryconresults($consulta);
    }

}

?>
