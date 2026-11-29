<?php

//Plantilla para clases Model

include_once './base/modelBase.php';

class planta_MODEL extends modelBase {

    function __construct() {
        $this->tabla = 'planta';
        $this->clave = array('id_edificio', 'id_planta');
        $this->foraneas = array();
        $this->autoincrement = array();
        $this->unicos = array();
    }

    /**
	 * Alta de una planta.
	 * Genera id_planta dentro del edificio seleccionado.
	 */
	function ADD() {

		$map = new mapping($this->tabla);

		$idEdificio = isset($this->valores['id_edificio'])
			? (int)$this->valores['id_edificio']
			: 0;

		if ($idEdificio <= 0) {
			return array(
				'ok' => false,
				'code' => 'INVALID_BUILDING',
				'message' => 'El edificio seleccionado no es válido.'
			);
		}

		// Iniciar transacción.
		$resultado = $map->lanzarquery('START TRANSACTION');

		if (!$resultado['ok']) {
			return $resultado;
		}

		// Bloquear la fila del edificio para evitar que dos altas
		// simultáneas generen el mismo identificador.
		$resultado = $map->lanzarqueryconresults(
			"SELECT id_edificio
			FROM edificio
			WHERE id_edificio = $idEdificio
			FOR UPDATE"
		);

		if (!$resultado['ok'] || empty($resultado['resource'])) {

			$map->lanzarquery('ROLLBACK');

			return array(
				'ok' => false,
				'code' => 'INVALID_BUILDING',
				'message' => 'El edificio seleccionado no existe.'
			);
		}

		// Obtener el siguiente identificador de planta para ese edificio.
		$map->query = "
			SELECT COALESCE(MAX(id_planta), 0) + 1
			FROM planta
			WHERE id_edificio = $idEdificio
		";

		$map->get_one_result_from_query();

		if (!$map->feedback['ok']) {
			$error = $map->feedback;
			$map->lanzarquery('ROLLBACK');
			return $error;
		}

		$siguienteId = (int)$map->feedback['resource'];

		if ($siguienteId <= 0) {
			$map->lanzarquery('ROLLBACK');

			return array(
				'ok' => false,
				'code' => 'ID_GENERATION_ERROR',
				'message' => 'No se pudo generar el identificador de la planta.'
			);
		}

		// Añadir el identificador generado a los valores.
		$this->valores['id_planta'] = $siguienteId;

		// Insertar la planta.
		$resultado = $map->ADD(
			$this->tabla,
			$this->listaAtributos,
			$this->valores,
			$this->autoincrement
		);

		if (!$resultado['ok']) {
			$map->lanzarquery('ROLLBACK');
			return $resultado;
		}

		// Confirmar la transacción.
		$resultadoCommit = $map->lanzarquery('COMMIT');

		if (!$resultadoCommit['ok']) {
			$map->lanzarquery('ROLLBACK');
			return $resultadoCommit;
		}

		// Devolver el identificador generado.
		$resultado['resource'] = $siguienteId;

		return $resultado;
	}


    /**
     * Búsqueda de plantas incluyendo el nombre del edificio.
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

        // nom_edificio no pertenece a la tabla planta.
        // Se recoge directamente de los parámetros recibidos.
        $filtros['nom_edificio'] = isset($_POST['nom_edificio'])
            ? $_POST['nom_edificio']
            : '';

        /*
         * La subconsulta permite utilizar los nombres de las columnas
         * sin prefijos en el filtro LIKE, evitando ambigüedades
         * entre id_edificio de planta y edificio.
         */
        $consultaBase = "
            SELECT p.*, e.nom_edificio
            FROM planta p
            INNER JOIN edificio e
                ON p.id_edificio = e.id_edificio
        ";

        $condiciones = $map->construirCondicionesWhereLIKE($filtros);

        $consultaCompleta = "
            SELECT *
            FROM ($consultaBase) AS plantas_completas
            WHERE $condiciones
        ";

        // Obtener el total de resultados.
        $map->query = "
            SELECT COUNT(*)
            FROM ($consultaBase) AS plantas_completas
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
            $consultaCompleta . " LIMIT $empieza, $filasPagina"
        );

        $resultado = $map->feedback;

        if ($resultado['ok'] && $resultado['code'] === 'RECORDSET_VACIO') {
            $resultado['resource'] = array();
        }

        $resultado['total'] = $total;
        $resultado['empieza'] = $empieza;
        $resultado['filas'] = $filasPagina;
        $resultado['criteriosbusqueda'] = $filtros;

        return $resultado;
    }
}

?>