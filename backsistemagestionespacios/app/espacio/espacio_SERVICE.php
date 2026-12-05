<?php
//Plantilla para clases Service

include_once './base/appServiceBase.php';

class espacio_SERVICE extends appServiceBase
{

	public $modelo;

	//METODOS

	function __construct()
	{
		parent::__construct();
	}

	function inicializarRest()
	{

		$this->listaAtributos = array(
			'id_espacio',
			'nom_espacio',
			'superf_espacio',
			'num_invent_espacio',
			'num_ocupantes_max',
			'cat_espacio',
			'anho_acad_espacio',
			'id_edificio',
			'id_planta',
			'id_facultad',
			'id_gestor'
		);

		$this->listaAtributosSelect = $this->listaAtributos;

		$this->notnull = array(
			'ADD' => array(
				'nom_espacio',
				'superf_espacio',
				'num_invent_espacio',
				'num_ocupantes_max',
				'cat_espacio',
				'anho_acad_espacio',
				'id_edificio',
				'id_planta'
			),
			'EDIT' => array(
				'id_espacio',
				'nom_espacio',
				'superf_espacio',
				'num_invent_espacio',
				'num_ocupantes_max',
				'cat_espacio',
				'anho_acad_espacio',
				'id_edificio',
				'id_planta'
			),
			'DELETE' => array(
				'id_espacio'
			)
		);

		$this->modelo = $this->crearModelOne('espacio');
	}

	/**
	 * Obtiene la planta y su edificio.
	 * Comprueba que ambos pertenecen al mismo año académico.
	 */
	function obtenerContextoPlanta($idEdificio, $idPlanta)
	{
		$map = new mapping('planta');

		$sql = "
            SELECT
                p.id_edificio,
                p.id_planta,
				p.superf_usable,
                p.anho_acad_planta,
                e.anho_acad_edificio
            FROM planta p
            INNER JOIN edificio e
                ON e.id_edificio = p.id_edificio
            WHERE p.id_edificio = " . intval($idEdificio) . "
            AND p.id_planta = " . intval($idPlanta) . "
            FOR UPDATE
        ";

		$resultado = $map->lanzarqueryconresults($sql);

		if (!$resultado['ok']) {
			return $resultado;
		}

		if (
			!is_array($resultado['resource']) ||
			empty($resultado['resource'])
		) {
			return array(
				'ok' => false,
				'code' => 'PLANT_NOT_FOUND',
				'message' => 'La planta seleccionada no existe en ese edificio.'
			);
		}

		$contexto = $resultado['resource'][0];

		if (
			$contexto['anho_acad_planta'] !==
			$contexto['anho_acad_edificio']
		) {
			return array(
				'ok' => false,
				'code' => 'PLANT_BUILDING_YEAR_MISMATCH',
				'message' => 'El año académico de la planta no coincide con el del edificio.'
			);
		}

		return array(
			'ok' => true,
			'resource' => $contexto
		);
	}

	/**
	 * Comprueba que la superficie acumulada de los espacios
	 * no supera la superficie usable de la planta.
	 *
	 * En EDIT excluye el espacio que se está modificando.
	 */
	function validarSuperficiePlanta(
		$idEdificio,
		$idPlanta,
		$superficieNueva,
		$superficieUsable,
		$idEspacioExcluir = null
	) {
		$map = new mapping('espacio');

		$sql = "
        SELECT COALESCE(SUM(superf_espacio), 0) AS superficie_ocupada
        FROM espacio
        WHERE id_edificio = " . intval($idEdificio) . "
        AND id_planta = " . intval($idPlanta);

		if ($idEspacioExcluir !== null) {
			$sql .= "
            AND id_espacio <> " . intval($idEspacioExcluir);
		}

		$resultado = $map->lanzarqueryconresults($sql);

		if (!$resultado['ok']) {
			return $resultado;
		}
		if (
			!isset($resultado['resource'][0]['superficie_ocupada'])
		) {
			return array(
				'ok' => false,
				'code' => 'PLANT_SURFACE_CHECK_KO',
				'message' => 'No se pudo calcular la superficie ocupada de la planta.'
			);
		}

		$superficieOcupada = (float) $resultado['resource'][0]['superficie_ocupada'];
		$superficieNueva = (float) $superficieNueva;
		$superficieUsable = (float) $superficieUsable;

		$superficieResultante = $superficieOcupada + $superficieNueva;

		if ($superficieResultante > $superficieUsable) {
			return array(
				'ok' => false,
				'code' => 'PLANT_USABLE_SURFACE_EXCEEDED',
				'params' => array(
					'superficieResultante' => number_format($superficieResultante, 2, ',', '.'),
					'superficieUsable' => number_format($superficieUsable, 2, ',', '.')
				)
			);
		}

		return array(
			'ok' => true,
			'superficie_ocupada' => $superficieOcupada,
			'superficie_resultante' => $superficieResultante
		);
	}

	/**
	 * Comprueba que la facultad existe.
	 * La facultad puede ser NULL.
	 */
	function validarFacultad($idFacultad)
	{
		if ($idFacultad === null) {
			return array('ok' => true);
		}

		$map = new mapping('facultad');

		$resultado = $map->lanzarqueryconresults("
            SELECT id_facultad
            FROM facultad
            WHERE id_facultad = " . intval($idFacultad)
		);

		if (!$resultado['ok']) {
			return $resultado;
		}

		if (
			!is_array($resultado['resource']) ||
			empty($resultado['resource'])
		) {
			return array(
				'ok' => false,
				'code' => 'FACULTY_NOT_FOUND',
				'message' => 'La facultad seleccionada no existe.'
			);
		}

		return array('ok' => true);
	}

	/**
	 * Comprueba que el gestor está asignado al edificio
	 * durante el año académico correspondiente.
	 * El gestor puede ser NULL.
	 */
	function validarGestor($idEdificio, $idGestor, $anhoAcademico)
	{
		if ($idGestor === null) {
			return array('ok' => true);
		}

		$map = new mapping('gestor_edificio');

		$sql = "
            SELECT ge.id_usuario
            FROM gestor_edificio ge
            INNER JOIN usuario u
                ON u.id_usuario = ge.id_usuario
            WHERE ge.id_edificio = " . intval($idEdificio) . "
            AND ge.id_usuario = " . intval($idGestor) . "
            AND ge.anho_acad_edificio = '" . addslashes($anhoAcademico) . "'
            AND u.id_grupo = 2
            AND u.activo_usuario = 1
        ";

		$resultado = $map->lanzarqueryconresults($sql);

		if (!$resultado['ok']) {
			return $resultado;
		}

		if (
			!is_array($resultado['resource']) ||
			empty($resultado['resource'])
		) {
			return array(
				'ok' => false,
				'code' => 'MANAGER_NOT_ASSIGNED',
				'message' => 'El gestor seleccionado no está asignado a ese edificio durante el año académico del espacio.'
			);
		}

		return array('ok' => true);
	}

	/**
	 * Valida los campos del espacio y sus relaciones.
	 */
	function validarDatosEspacio($contexto)
	{

		$nombre = trim($_POST['nom_espacio'] ?? '');
		$superficie = trim((string) ($_POST['superf_espacio'] ?? ''));
		$inventario = trim($_POST['num_invent_espacio'] ?? '');
		$ocupantes = trim((string) ($_POST['num_ocupantes_max'] ?? ''));
		$categoria = trim($_POST['cat_espacio'] ?? '');
		$anhoRecibido = trim($_POST['anho_acad_espacio'] ?? '');

		// Nombre.
		if ($nombre === '' || mb_strlen($nombre, 'UTF-8') > 100) {
			return array(
				'ok' => false,
				'code' => 'SPACE_NAME_INVALID',
				'message' => 'El nombre del espacio es obligatorio y no puede superar los 100 caracteres.'
			);
		}

		// Superficie.
		if (
			!preg_match('/^\d+(\.\d{1,2})?$/', $superficie) ||
			floatval($superficie) <= 0 ||
			floatval($superficie) > 99999999.99
		) {
			return array(
				'ok' => false,
				'code' => 'SPACE_SURFACE_INVALID',
				'message' => 'La superficie debe ser mayor que cero y tener como máximo dos decimales.'
			);
		}

		// Número de inventario.
		if (
			$inventario === '' ||
			mb_strlen($inventario, 'UTF-8') > 30
		) {
			return array(
				'ok' => false,
				'code' => 'SPACE_INVENTORY_INVALID',
				'message' => 'El número de inventario es obligatorio y no puede superar los 30 caracteres.'
			);
		}

		// Ocupantes máximos.
		if (
			!preg_match('/^\d+$/', $ocupantes) ||
			(float) $ocupantes > 4294967295
		) {
			return array(
				'ok' => false,
				'code' => 'SPACE_OCCUPANTS_INVALID',
				'message' => 'El número máximo de ocupantes debe ser un entero no negativo.'
			);
		}

		// Categoría.
		if (
			$categoria === '' ||
			mb_strlen($categoria, 'UTF-8') > 50
		) {
			return array(
				'ok' => false,
				'code' => 'SPACE_CATEGORY_INVALID',
				'message' => 'La categoría es obligatoria y no puede superar los 50 caracteres.'
			);
		}

		// Año académico: debe coincidir con planta y edificio.
		$anhoAcademico = $contexto['anho_acad_edificio'];

		if ($anhoRecibido !== $anhoAcademico) {
			return array(
				'ok' => false,
				'code' => 'SPACE_YEAR_MISMATCH',
				'message' => 'El año académico del espacio debe coincidir con el de su planta y edificio.'
			);
		}

		// Facultad opcional.
		$idFacultad = null;

		if (
			isset($_POST['id_facultad']) &&
			$_POST['id_facultad'] !== ''
		) {
			$idFacultad = filter_var(
				$_POST['id_facultad'],
				FILTER_VALIDATE_INT
			);

			if ($idFacultad === false || $idFacultad <= 0) {
				return array(
					'ok' => false,
					'code' => 'FACULTY_ID_INVALID'
				);
			}

			$validacionFacultad = $this->validarFacultad($idFacultad);

			if (!$validacionFacultad['ok']) {
				return $validacionFacultad;
			}
		}

		// Gestor opcional.
		$idGestor = null;

		if (
			isset($_POST['id_gestor']) &&
			$_POST['id_gestor'] !== ''
		) {
			$idGestor = filter_var(
				$_POST['id_gestor'],
				FILTER_VALIDATE_INT
			);

			if ($idGestor === false || $idGestor <= 0) {
				return array(
					'ok' => false,
					'code' => 'MANAGER_ID_INVALID'
				);
			}

			$validacionGestor = $this->validarGestor(
				$contexto['id_edificio'],
				$idGestor,
				$anhoAcademico
			);

			if (!$validacionGestor['ok']) {
				return $validacionGestor;
			}
		}

		return array(
			'ok' => true,
			'datos' => array(
				'nom_espacio' => $nombre,
				'superf_espacio' => $superficie,
				'num_invent_espacio' => $inventario,
				'num_ocupantes_max' => $ocupantes,
				'cat_espacio' => $categoria,
				'anho_acad_espacio' => $anhoAcademico,
				'id_edificio' => intval($contexto['id_edificio']),
				'id_planta' => intval($contexto['id_planta']),
				'id_facultad' => $idFacultad,
				'id_gestor' => $idGestor
			)
		);
	}

	/**
	 * Valida la lista de ocupaciones recibida.
	 * Acepta tanto un array PHP como una cadena JSON.
	 */
	function validarOcupaciones()
	{
		if (!array_key_exists('ocupaciones', $_POST)) {
			return array(
				'ok' => false,
				'code' => 'OCCUPATIONS_REQUIRED',
				'message' => 'Debes enviar la lista de ocupaciones, aunque esté vacía.'
			);
		}

		$ocupaciones = $_POST['ocupaciones'];

		if (is_string($ocupaciones)) {
			$ocupaciones = json_decode($ocupaciones, true);

			if (json_last_error() !== JSON_ERROR_NONE) {
				return array(
					'ok' => false,
					'code' => 'OCCUPATIONS_INVALID_JSON',
					'message' => 'El formato de las ocupaciones no es válido.'
				);
			}
		}

		if (!is_array($ocupaciones)) {
			return array(
				'ok' => false,
				'code' => 'OCCUPATIONS_INVALID',
				'message' => 'Las ocupaciones deben enviarse como una lista.'
			);
		}

		$map = new mapping('ocupante');
		$datosValidados = array();

		foreach ($ocupaciones as $ocupacion) {

			if (
				!is_array($ocupacion) ||
				!isset($ocupacion['tipo_ocupante']) ||
				!isset($ocupacion['hrs_ocupacion']) ||
				!isset($ocupacion['num_dias_ocupacion'])
			) {
				return array(
					'ok' => false,
					'code' => 'OCCUPATION_FIELDS_INVALID',
					'message' => 'Cada ocupación debe incluir tipo, horas y días.'
				);
			}

			$tipo = trim($ocupacion['tipo_ocupante']);
			$horas = trim((string) $ocupacion['hrs_ocupacion']);
			$dias = trim((string) $ocupacion['num_dias_ocupacion']);

			// Tipo de ocupante.
			if ($tipo === '' || strlen($tipo) > 50) {
				return array(
					'ok' => false,
					'code' => 'OCCUPATION_TYPE_INVALID',
					'message' => 'El tipo de ocupante no es válido.'
				);
			}

			// Horas: DECIMAL(5,2), máximo 999.99.
			if (
				!preg_match('/^\d{1,3}(\.\d{1,2})?$/', $horas) ||
				(float) $horas > 999.99
			) {
				return array(
					'ok' => false,
					'code' => 'OCCUPATION_HOURS_INVALID',
					'message' => 'Las horas deben ser un número entre 0 y 999.99, con un máximo de dos decimales.'
				);
			}

			// Días: INT UNSIGNED.
			if (
				!preg_match('/^\d+$/', $dias) ||
				(float) $dias > 4294967295
			) {
				return array(
					'ok' => false,
					'code' => 'OCCUPATION_DAYS_INVALID',
					'message' => 'El número de días debe ser un entero no negativo.'
				);
			}

			// Comprobar que el tipo existe en el catálogo.
			$resultadoTipo = $map->lanzarqueryconresults("
				SELECT tipo_ocupante
				FROM ocupante
				WHERE tipo_ocupante = '" . addslashes($tipo) . "'
			");

			if (!$resultadoTipo['ok']) {
				return $resultadoTipo;
			}

			if (
				!is_array($resultadoTipo['resource']) ||
				empty($resultadoTipo['resource'])
			) {
				return array(
					'ok' => false,
					'code' => 'OCCUPATION_TYPE_NOT_FOUND',
					'message' => 'El tipo de ocupante "' . $tipo . '" no existe.'
				);
			}

			$datosValidados[] = array(
				'tipo_ocupante' => $tipo,
				'hrs_ocupacion' => $horas,
				'num_dias_ocupacion' => $dias
			);
		}

		// Comprobar que no se supera la capacidad máxima del espacio.
		$capacidadMaxima = filter_var(
			$_POST['num_ocupantes_max'] ?? null,
			FILTER_VALIDATE_INT
		);

		if ($capacidadMaxima === false || $capacidadMaxima < 0) {
			return array(
				'ok' => false,
				'code' => 'SPACE_OCCUPANTS_INVALID',
				'message' => 'La capacidad máxima del espacio no es válida.'
			);
		}

		if (count($datosValidados) > $capacidadMaxima) {
			return array(
				'ok' => false,
				'code' => 'OCCUPANTS_CAPACITY_EXCEEDED',
				'message' => 'El número de ocupaciones supera la capacidad máxima del espacio (' . $capacidadMaxima . ').'
			);
		}

		return array(
			'ok' => true,
			'datos' => $datosValidados
		);
	}

	/**
	 * Guarda las ocupaciones de un espacio.
	 * Se utiliza dentro de la transacción de ADD o EDIT.
	 */
	function guardarOcupaciones($idEspacio, $ocupaciones)
	{
		$map = new mapping('ocupa');

		foreach ($ocupaciones as $ocupacion) {

			$sql = "
				INSERT INTO ocupa (
					tipo_ocupante,
					id_espacio,
					hrs_ocupacion,
					num_dias_ocupacion
				) VALUES (
					'" . addslashes($ocupacion['tipo_ocupante']) . "',
					" . intval($idEspacio) . ",
					" . $ocupacion['hrs_ocupacion'] . ",
					" . $ocupacion['num_dias_ocupacion'] . "
				)
			";

			$resultado = $map->lanzarquery($sql);

			if (!$resultado['ok'] || $resultado['code'] !== 'QUERY_OK') {
				return array(
					'ok' => false,
					'code' => 'OCCUPATION_INSERT_KO',
					'message' => 'No se pudo guardar una de las ocupaciones.'
				);
			}
		}

		return array('ok' => true);
	}

	/**
	 * Sustituye todas las ocupaciones de un espacio.
	 */
	function sustituirOcupaciones($idEspacio, $ocupaciones)
	{
		$map = new mapping('ocupa');

		$resultado = $map->lanzarquery("
			DELETE FROM ocupa
			WHERE id_espacio = " . intval($idEspacio)
		);

		if (!$resultado['ok'] || $resultado['code'] !== 'QUERY_OK') {
			return array(
				'ok' => false,
				'code' => 'OCCUPATION_DELETE_KO',
				'message' => 'No se pudieron eliminar las ocupaciones anteriores.'
			);
		}

		return $this->guardarOcupaciones($idEspacio, $ocupaciones);
	}

	/**
	 * Recupera el último ID autoincremental generado.
	 */
	function obtenerUltimoIdEspacio()
	{
		$map = new mapping('espacio');

		$resultado = $map->lanzarqueryconresults("
			SELECT LAST_INSERT_ID() AS id_espacio
		");

		if (
			!$resultado['ok'] ||
			!is_array($resultado['resource']) ||
			empty($resultado['resource'])
		) {
			return array(
				'ok' => false,
				'code' => 'SPACE_ID_RECOVERY_KO',
				'message' => 'No se pudo recuperar el identificador del espacio creado.'
			);
		}

		return array(
			'ok' => true,
			'id_espacio' => intval($resultado['resource'][0]['id_espacio'])
		);
	}

	/**
	 * Crea un espacio.
	 */
	function ADD()
	{

		$idEdificio = filter_var(
			$_POST['id_edificio'] ?? null,
			FILTER_VALIDATE_INT
		);

		$idPlanta = filter_var(
			$_POST['id_planta'] ?? null,
			FILTER_VALIDATE_INT
		);

		if (
			$idEdificio === false || $idEdificio <= 0 ||
			$idPlanta === false || $idPlanta <= 0
		) {
			return array(
				'ok' => false,
				'code' => 'SPACE_LOCATION_INVALID',
				'message' => 'El edificio o la planta seleccionados no son válidos.'
			);
		}

		$map = new mapping('espacio');
		$transaccionActiva = false;

		try {

			$res = $map->lanzarquery("START TRANSACTION");

			if (!$res['ok']) {
				throw new Exception('No se pudo iniciar la transacción.');
			}

			$transaccionActiva = true;

			$resultadoContexto = $this->obtenerContextoPlanta(
				$idEdificio,
				$idPlanta
			);

			$permiso = $this->obtenerDatosToken();
			$idGrupoUsuario = intval($permiso["data"]->id_grupo);
			$idUsuario = intval($permiso["data"]->id_usuario);

			// Si es gestor, queda automáticamente como responsable
			// del espacio que está creando.
			if ($idGrupoUsuario === 2) {
				$_POST['id_gestor'] = $idUsuario;
			}

			$validacion = $this->validarDatosEspacio(
				$resultadoContexto['resource']
			);

			if (!$validacion['ok']) {
				throw new Exception($validacion['message']);
			}

			// Comprobar que no se supera la superficie usable de la planta.
			$validacionSuperficie = $this->validarSuperficiePlanta(
				$idEdificio,
				$idPlanta,
				$validacion['datos']['superf_espacio'],
				$resultadoContexto['resource']['superf_usable']
			);

			if (!$validacionSuperficie['ok']) {
				if ($transaccionActiva) {
					$map->lanzarquery("ROLLBACK");
					$transaccionActiva = false;
				}

				return $validacionSuperficie;
			}

			$validacionOcupaciones = $this->validarOcupaciones();

			if (!$validacionOcupaciones['ok']) {
				throw new Exception($validacionOcupaciones['message']);
			}

			$ocupaciones = $validacionOcupaciones['datos'];

			$datos = $validacion['datos'];

			// Adaptar los campos opcionales al formato que espera mapping->ADD().
			if ($datos['id_facultad'] === null) {
				$datos['id_facultad'] = '';
			}

			if ($datos['id_gestor'] === null) {
				$datos['id_gestor'] = '';
			}

			$this->modelo->valores = $datos;

			$resultado = $this->modelo->ADD();

			if (!$resultado['ok'] || $resultado['code'] !== 'QUERY_OK') {
				throw new Exception('No se pudo crear el espacio.');
			}

			$resultadoId = $this->obtenerUltimoIdEspacio();

			if (!$resultadoId['ok']) {
				throw new Exception($resultadoId['message']);
			}

			$idEspacio = $resultadoId['id_espacio'];

			$resultadoOcupaciones = $this->guardarOcupaciones(
				$idEspacio,
				$ocupaciones
			);

			if (!$resultadoOcupaciones['ok']) {
				throw new Exception($resultadoOcupaciones['message']);
			}

			$res = $map->lanzarquery("COMMIT");

			if (!$res['ok']) {
				throw new Exception('No se pudo confirmar el alta del espacio.');
			}

			$transaccionActiva = false;

			return $resultado;

		} catch (Throwable $e) {

			if ($transaccionActiva) {
				$map->lanzarquery("ROLLBACK");
			}

			return array(
				'ok' => false,
				'code' => 'SPACE_ADD_KO',
				'message' => $e->getMessage()
			);
		}
	}

	/**
	 * Modifica un espacio.
	 */
	function EDIT()
	{
		$idEspacio = filter_var(
			$_POST['id_espacio'] ?? null,
			FILTER_VALIDATE_INT
		);

		$idEdificio = filter_var(
			$_POST['id_edificio'] ?? null,
			FILTER_VALIDATE_INT
		);

		$idPlanta = filter_var(
			$_POST['id_planta'] ?? null,
			FILTER_VALIDATE_INT
		);

		if (
			$idEspacio === false || $idEspacio <= 0 ||
			$idEdificio === false || $idEdificio <= 0 ||
			$idPlanta === false || $idPlanta <= 0
		) {
			return array(
				'ok' => false,
				'code' => 'SPACE_ID_INVALID'
			);
		}

		$map = new mapping('espacio');
		$transaccionActiva = false;

		try {

			$res = $map->lanzarquery("START TRANSACTION");

			if (!$res['ok']) {
				throw new Exception('No se pudo iniciar la transacción.');
			}

			$transaccionActiva = true;

			// Comprobar que el espacio existe y bloquear su registro.
			$resultadoEspacio = $map->lanzarqueryconresults("
            SELECT id_espacio, id_gestor
            FROM espacio
            WHERE id_espacio = " . intval($idEspacio) . "
            FOR UPDATE
        ");

			if (!$resultadoEspacio['ok']) {
				throw new Exception('No se pudo consultar el espacio.');
			}

			if (
				!is_array($resultadoEspacio['resource']) ||
				empty($resultadoEspacio['resource'])
			) {
				throw new Exception('El espacio que intentas modificar no existe.');
			}

			// Comprobar la planta y el edificio seleccionados.
			$resultadoContexto = $this->obtenerContextoPlanta(
				$idEdificio,
				$idPlanta
			);

			if (!$resultadoContexto['ok']) {
				throw new Exception(
					$resultadoContexto['message'] ??
					'No se pudo comprobar la planta seleccionada.'
				);
			}

			// Obtener el grupo del usuario autenticado.
			$datosToken = $this->obtenerDatosToken();

			if (!$datosToken['ok']) {
				throw new Exception('No se pudo comprobar el usuario autenticado.');
			}

			$idGrupoUsuario = intval($datosToken['data']->id_grupo);

			// El gestor no puede cambiar el responsable del espacio.
			// Se conserva el gestor que ya está guardado en la base de datos.
			if ($idGrupoUsuario === 2) {

				$idGestorActual = $resultadoEspacio['resource'][0]['id_gestor'];

				$_POST['id_gestor'] = $idGestorActual === null
					? ''
					: intval($idGestorActual);
			}

			// Validar los datos del espacio.
			$validacion = $this->validarDatosEspacio(
				$resultadoContexto['resource']
			);

			if (!$validacion['ok']) {
				throw new Exception($validacion['message']);
			}

			// Comprobar que no se supera la superficie usable de la planta.
			// Se excluye el espacio actual para no sumar su superficie dos veces.
			$validacionSuperficie = $this->validarSuperficiePlanta(
				$idEdificio,
				$idPlanta,
				$validacion['datos']['superf_espacio'],
				$resultadoContexto['resource']['superf_usable'],
				$idEspacio
			);

			if (!$validacionSuperficie['ok']) {
				$map->lanzarquery("ROLLBACK");
				$transaccionActiva = false;

				return $validacionSuperficie;
			}

			// Validar las ocupaciones.
			$validacionOcupaciones = $this->validarOcupaciones();

			if (!$validacionOcupaciones['ok']) {
				throw new Exception($validacionOcupaciones['message']);
			}

			$ocupaciones = $validacionOcupaciones['datos'];

			// Preparar los datos para modificar el espacio.
			$datos = $validacion['datos'];
			$datos['id_espacio'] = intval($idEspacio);

			// Adaptar los campos opcionales al formato que espera mapping->EDIT().
			// El mapping solo convierte a NULL cuando el valor es string vacío ''.
			if ($datos['id_facultad'] === null) {
				$datos['id_facultad'] = '';
			}

			if ($datos['id_gestor'] === null) {
				$datos['id_gestor'] = '';
			}

			$this->modelo->valores = $datos;

			$resultado = $this->modelo->EDIT();

			if (!$resultado['ok'] || $resultado['code'] !== 'QUERY_OK') {
				throw new Exception('No se pudo modificar el espacio.');
			}

			// Sustituir las ocupaciones anteriores por las recibidas.
			$resultadoOcupaciones = $this->sustituirOcupaciones(
				$idEspacio,
				$ocupaciones
			);

			if (!$resultadoOcupaciones['ok']) {
				throw new Exception($resultadoOcupaciones['message']);
			}

			// Confirmar la transacción.
			$res = $map->lanzarquery("COMMIT");

			if (!$res['ok']) {
				throw new Exception('No se pudo confirmar la modificación.');
			}

			$transaccionActiva = false;

			return $resultado;

		} catch (Throwable $e) {

			if ($transaccionActiva) {
				$map->lanzarquery("ROLLBACK");
			}

			return array(
				'ok' => false,
				'code' => 'SPACE_EDIT_KO',
				'message' => $e->getMessage()
			);
		}
	}

	/**  
	 * Elimina un espacio. 
	 * Las relaciones de ocupa se eliminan mediante ON DELETE CASCADE.
	 */
	function DELETE()
	{
		$idEspacio = filter_var(
			$_POST['id_espacio'] ?? null,
			FILTER_VALIDATE_INT
		);

		if ($idEspacio === false || $idEspacio <= 0) {
			return array(
				'ok' => false,
				'code' => 'SPACE_ID_INVALID',
				'message' => 'El identificador del espacio no es válido.'
			);
		}

		$map = new mapping('espacio');
		$transaccionActiva = false;

		try {

			$res = $map->lanzarquery("START TRANSACTION");

			if (!$res['ok']) {
				throw new Exception('No se pudo iniciar la transacción.');
			}

			$transaccionActiva = true;

			$comprobacion = $map->lanzarqueryconresults("
                SELECT id_espacio
                FROM espacio
                WHERE id_espacio = " . intval($idEspacio) . "
                FOR UPDATE
            ");

			if (!$comprobacion['ok']) {
				throw new Exception('No se pudo comprobar el espacio.');
			}

			if (
				!is_array($comprobacion['resource']) ||
				empty($comprobacion['resource'])
			) {
				throw new Exception('El espacio que intentas eliminar no existe.');
			}

			$this->modelo->valores = array(
				'id_espacio' => intval($idEspacio)
			);

			$resultado = $this->modelo->DELETE();

			if (!$resultado['ok'] || $resultado['code'] !== 'QUERY_OK') {
				throw new Exception('No se pudo eliminar el espacio.');
			}

			$res = $map->lanzarquery("COMMIT");

			if (!$res['ok']) {
				throw new Exception('No se pudo confirmar la eliminación.');
			}

			$transaccionActiva = false;

			return $resultado;

		} catch (Throwable $e) {

			if ($transaccionActiva) {
				$map->lanzarquery("ROLLBACK");
			}

			return array(
				'ok' => false,
				'code' => 'SPACE_DELETE_KO',
				'message' => $e->getMessage()
			);
		}
	}

	function SEARCH_TIPOS_OCUPANTE()
	{
		return $this->modelo->SEARCH_TIPOS_OCUPANTE();
	}

}
?>