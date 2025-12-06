// ---------------------------------------------------------
//  EXAMEN DWEC — parkingPanel.js
//  Se debe implementar TODA la lógica del parking.
// ---------------------------------------------------------

(() => {
  // ---------------------------
  //  CONSTANTES DEL PARKING
  // ---------------------------
  const PLAZAS_ALUMNOS = 400;
  const PLAZAS_PROFES = 200;
  const PLAZAS_MOTOS = 100;

  // ---------------------------
  //  CLAVES DEL LOCALSTORAGE
  // ---------------------------
  const KEY_OPERARIO = "parking_operario";
  const KEY_VEHICULOS = "parking_vehiculos";

  // ---------------------------
  //  ESTADO
  // ---------------------------
  let operario = null;
  let vehiculos = []; // Los alumnos deben gestionar este array

  // ---------------------------
  //  FUNCIONES AUXILIARES
  // ---------------------------
  const $ = (id) => document.getElementById(id);

  function ahora() {
    const d = new Date();
    return `${d.toLocaleDateString()} - ${d.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  }

  // ---------------------------
  //  CARGA Y GUARDADO
  // ---------------------------
  function cargarEstado() {
    // TODO: Cargar operario y vehículos desde localStorage
    // operario = ...
    // vehiculos = ...

    operario = localStorage.getItem(KEY_OPERARIO) || null;
    const vehiculosGuardados = localStorage.getItem(KEY_VEHICULOS);
    vehiculos = vehiculosGuardados ? JSON.parse(vehiculosGuardados) : [];
  }

  function guardarVehiculos() {
    // TODO: Guardar el array en localStorage
    localStorage.setItem("parking_vehiculos", JSON.stringify(vehiculos));
  }

  function establecerOperario(nombre) {
    // TODO: Guardar operario en localStorage
    // TODO: Mostrar "Bienvenido/a, ..."

    localStorage.setItem("parking_operario", nombre);
    operario = nombre;
    let nombreOperario = $("operarioBienvenida");
    nombreOperario.textContent = `Bienvenido/a, ${operario}`;
  }

  // ---------------------------
  //  VISTAS (CAMBIO DE PANELES)
  // ---------------------------
  function ocultarTodasLasVistas() {
    document
      .querySelectorAll(".view")
      .forEach((v) => (v.style.display = "none"));
  }

  function mostrarVista(id) {
    ocultarTodasLasVistas();
    const panel = $(id);
    if (panel) panel.style.display = "block";
  }

  // ---------------------------
  //  PLAZAS DISPONIBLES
  // ---------------------------
  function plazasOcupadas() {
    // TODO: Calcular cuántos vehículos hay dentro por tipo
    /*return {
      alumnos: 0,
      profesores: 0,
      motos: 0,
    };*/

    // Inicializamos contadores
    let alumnos = 0;
    let profesores = 0;
    let motos = 0;

    // Recorremos los vehículos
    vehiculos.forEach((v) => {
      if (v.estado === "dentro") {
        // solo los que están dentro
        if (v.tipo.toLowerCase() === "moto") {
          motos++;
        } else if (v.tipo.toLowerCase() === "coche") {
          // asumimos que "propietario" indica alumno o profesor
          if (v.propietario.toLowerCase() === "alumno") alumnos++;
          else if (v.propietario.toLowerCase() === "profesor") profesores++;
        }
      }
    });

    return { alumnos, profesores, motos };
  }

  function plazasLibres() {
    const occ = plazasOcupadas();
    return {
      alumnos: PLAZAS_ALUMNOS - occ.alumnos,
      profesores: PLAZAS_PROFES - occ.profesores,
      motos: PLAZAS_MOTOS - occ.motos,
    };
  }

  function renderContadores() {
    // TODO: Actualizar contador superior
    // TODO: Mostrar bloques con plazas libres
    // Calculamos las plazas libres
    const libres = plazasLibres();

    // Obtenemos el contenedor superior
    const cont = $("contadorPlazas");

    // Mostramos el número de plazas libres de cada tipo
    cont.innerHTML = `Alumnos: ${libres.alumnos} | Profesores: ${libres.profesores} | Motos:</strong> ${libres.motos}`;
  }

  function mostrarMensaje(texto, esError = false) {
    const m = $("mensajes");
    m.textContent = texto;
    m.style.color = esError ? "crimson" : "white";
    setTimeout(() => {
      if (m.textContent === texto) m.textContent = "";
    }, 4000);
  }

  // ---------------------------
  //  REGISTRO DE VEHÍCULO
  // ---------------------------
  function registrarVehiculo(e) {
    e.preventDefault();

    // TODO: Obtener datos formulario
    // TODO: Validar matrícula duplicada
    // TODO: Insertar en array vehiculos
    // TODO: Guardar en localStorage
    // TODO: Mostrar mensaje éxito
    // TODO: Volver a home

    let formulario = $("formRegistro");
    let propietario = $("propietario");
    let tipo = $("tipo");
    let matricula = $("matricula");

    // VALIDAR MATRÍCULA VACÍA
    if (matricula.value.trim() === "") {
      alert("Debes introducir una matrícula.");
      return;
    }

    // VALIDAR MATRÍCULA DUPLICADA
    let existe = vehiculos.some(
      (v) => v.matricula.toUpperCase() === matricula.value.trim().toUpperCase()
    );
    if (existe) {
      alert("Ya existe un vehículo registrado con esa matrícula.");
      return;
    }

    // CREAR EL VEHÍCULO
    let vehiculo = {
      propietario: propietario.value.trim(),
      tipo: tipo.value.trim(),
      matricula: matricula.value.trim().toUpperCase(),
      curso: 2025,
      operarioRegistro: operario,
      tiempoTotal: 0,
      historial: [{ tipo: "entrada", fecha: ahora() }],
      estado: "dentro",
    };

    // AÑADIMOS AL ARRAY
    vehiculos.push(vehiculo);

    // AÑADIMOS A LOCALSTORAGE
    guardarVehiculos();

    // MOSTRAMOS POR PANTALLA QUE EL VEHÍCULO SE HA GUARDADO
    alert("Vehículo registrado correctamente");

    // RESETEAMOS EL FORMULARIO
    //formulario.reset();

    // VOLVEMOS A LA HOME
    iniciar();
  }

  // ---------------------------
  //  ENTRADA
  // ---------------------------
  function registrarEntrada(e) {
    e.preventDefault();

    // TODO: Buscar vehículo
    // TODO: Comprobar si está registrado
    // TODO: Comprobar si ya está dentro
    // TODO: Comprobar plazas disponibles
    // TODO: Registrar entrada (fecha + operario)
    // TODO: Guardar y actualizar contadores
    // TODO: Volver a home

    let matriculaEntrada = $("matEntrada");
    matricula = matriculaEntrada.value.trim().toUpperCase();

    if (!matricula) {
      alert("Debes introducir una matrícula.");
      return;
    }

    // Cargar array de vehículos desde localStorage
    const vehiculosGuardados = localStorage.getItem("parking_vehiculos");
    const vehiculosLS = vehiculosGuardados
      ? JSON.parse(vehiculosGuardados)
      : [];

    // Buscar vehículo
    const vehiculo = vehiculosLS.find((v) => v.matricula === matricula);

    if (!vehiculo) {
      alert("Vehículo no registrado. Por favor, regístrelo primero.");
      return;
    }

    // Comprobar si ya está dentro
    if (vehiculo.estado === "dentro") {
      alert("Este vehículo ya está dentro del parking.");
      return;
    }

    // Comprobar plazas disponibles
    const libres = plazasLibres();
    const tipoVehiculo = vehiculo.tipo.toLowerCase(); // "coche" o "moto"

    if (
      (tipoVehiculo === "coche" &&
        vehiculo.propietario.toLowerCase() === "alumno" &&
        libres.alumnos <= 0) ||
      (tipoVehiculo === "coche" &&
        vehiculo.propietario.toLowerCase() === "profesor" &&
        libres.profesores <= 0) ||
      (tipoVehiculo === "moto" && libres.motos <= 0)
    ) {
      alert("No hay plazas disponibles para este tipo de vehículo.");
      return;
    }
    // Registrar la entrada
    vehiculo.historial = Array.isArray(vehiculo.historial)
      ? vehiculo.historial
      : [];
    vehiculo.historial.push({ tipo: "entrada", fecha: ahora() });

    vehiculo.estado = "dentro"; // actualizar estado

    // Guardar cambios en localStorage
    localStorage.setItem("parking_vehiculos", JSON.stringify(vehiculosLS));

    alert("Entrada registrada correctamente");

    // Opcional: volver a home
    iniciar();
  }

  // ---------------------------
  //  SALIDA
  // ---------------------------
  function registrarSalida(e) {
    e.preventDefault();

    // TODO: Buscar vehículo
    // TODO: Validar que está dentro
    // TODO: Calcular minutos aparcados
    // TODO: Sumar al tiempo total
    // TODO: Registrar salida
    // TODO: Guardar y volver home

    const matriculaSalida = $("matSalida"); // id del input del formulario de salida
    matricula = matriculaSalida.value.trim().toUpperCase();

    if (!matricula) {
      alert("Debes introducir una matrícula.");
      return;
    }

    // Cargar array de vehículos desde localStorage
    const vehiculosGuardados = localStorage.getItem("parking_vehiculos");
    const vehiculosLS = vehiculosGuardados
      ? JSON.parse(vehiculosGuardados)
      : [];

    // Buscar vehículo
    const vehiculo = vehiculosLS.find((v) => v.matricula === matricula);

    if (!vehiculo) {
      alert("Vehículo no registrado. Por favor, regístrelo primero.");
      return;
    }

    // Validar que está dentro
    if (vehiculo.estado !== "dentro") {
      alert("Este vehículo no está dentro del parking.");
      return;
    }

    // Calcular minutos aparcados
    const ultimaEntrada = vehiculo.historial
      .slice() // copiamos el historial
      .reverse() // empezamos por el último
      .find((h) => h.tipo === "entrada");

    if (!ultimaEntrada) {
      alert("No se encontró registro de entrada para este vehículo.");
      return;
    }

    const fechaEntrada = parseFecha(ultimaEntrada.fecha);
    const fechaSalida = new Date();
    const minutosAparcados = Math.round((fechaSalida - fechaEntrada) / 60000); // milisegundos a minutos

    // Sumar al tiempo total
    vehiculo.tiempoTotal = (vehiculo.tiempoTotal || 0) + minutosAparcados;

    // Registrar salida en historial
    vehiculo.historial.push({ tipo: "salida", fecha: ahora() });

    // Actualizar estado
    vehiculo.estado = "fuera";

    // Guardar en localStorage
    localStorage.setItem("parking_vehiculos", JSON.stringify(vehiculosLS));

    alert(
      `Salida registrada correctamente. Tiempo aparcado: ${minutosAparcados} minutos.`
    );

    // Volver a home
    iniciar();
  }

  // ---------------------------
  //  LISTADO
  // ---------------------------
  function verListado() {
    const cont = $("tablaListado");

    // TODO: Construir tabla con todos los vehículos
    // TODO: Mostrar datos de última entrada / salida

    cont.innerHTML = "";

    if (!vehiculos.length) {
      cont.innerHTML = "<p>No hay vehículos registrados.</p>";
      mostrarVista("listado");
      return;
    }

    const tabla = document.createElement("table");
    tabla.classList.add("listado-vehiculos");

    const thead = document.createElement("thead");
    thead.innerHTML = `
    <tr>
      <th>Matrícula</th>
      <th>Propietario</th>
      <th>Tipo</th>
      <th>Estado</th>
      <th>Tiempo Total (min)</th>
      <th>Última Entrada</th>
      <th>Última Salida</th>
      <th>Operario Registro</th>
    </tr>
  `;
    tabla.appendChild(thead);

    const tbody = document.createElement("tbody");

    vehiculos.forEach((v) => {
      v.historial = Array.isArray(v.historial) ? v.historial : [];

      const entradas = v.historial.filter((h) => h.tipo === "entrada");
      const salidas = v.historial.filter((h) => h.tipo === "salida");

      const ultimaEntrada = entradas.length
        ? entradas[entradas.length - 1].fecha
        : "-";
      const ultimaSalida = salidas.length
        ? salidas[salidas.length - 1].fecha
        : "-";

      const fila = document.createElement("tr");
      fila.innerHTML = `
      <td>${v.matricula}</td>
      <td>${v.propietario}</td>
      <td>${v.tipo}</td>
      <td>${v.estado}</td>
      <td>${v.tiempoTotal || 0}</td>
      <td>${ultimaEntrada}</td>
      <td>${ultimaSalida}</td>
      <td>${v.operarioRegistro}</td>
    `;
      tbody.appendChild(fila);
    });

    tabla.appendChild(tbody);
    cont.appendChild(tabla);

    mostrarVista("listado");
  }

  // ---------------------------
  //  OPERARIO
  // ---------------------------
  function pedirOperario() {
    // TODO: Si no existe en localStorage → pedirlo
    if (!operario) {
      operario = prompt("Introduce el nombre del operario");
      if (operario === "" || operario === null) {
        operario = "Anónimo";
      }
      establecerOperario(operario);
    } else {
      establecerOperario(operario);
    }
  }

  function cambiarOperario() {
    // TODO: Pedir nuevo nombre
    // TODO: Guardar y actualizar cabecera
    operario = prompt("Introduce el nombre del nuevo operario");
    if (operario === "" || operario === null) {
      operario = "Anónimo";
    }
    establecerOperario(operario);
  }

  // ---------------------------
  //  EVENTOS DEL MENÚ
  // ---------------------------
  function activarMenu() {
    document.querySelectorAll(".menu-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const destino = btn.dataset.target;

        if (destino === "listado") verListado();
        if (destino === "cambiarOperario") cambiarOperario();

        mostrarVista(destino);
      });
    });

    // Botones de volver
    document.querySelectorAll(".btnVolver").forEach((b) => {
      b.addEventListener("click", () => iniciar());
    });
  }

  // ---------------------------
  //  EVENTOS DE FORMULARIOS
  // ---------------------------
  function activarFormularios() {
    $("formRegistro").addEventListener("submit", registrarVehiculo);
    $("formEntrada").addEventListener("submit", registrarEntrada);
    $("formSalida").addEventListener("submit", registrarSalida);
  }

  //MIS RECURSOS
  function mostrarLocalStorage() {
    console.log(localStorage);
  }

  function parseFecha(str) {
    // str = "dd/mm/yyyy - hh:mm"
    const [fecha, hora] = str.split(" - ");
    const [dd, mm, yyyy] = fecha.split("/").map(Number);
    const [hh, min] = hora.split(":").map(Number);
    return new Date(yyyy, mm - 1, dd, hh, min);
  }

  // ---------------------------
  //  INICIO
  // ---------------------------
  function iniciar() {
    cargarEstado();
    pedirOperario();
    renderContadores();
    activarMenu();
    activarFormularios();
    mostrarVista("home");
  }

  document.addEventListener("DOMContentLoaded", iniciar);
})();
