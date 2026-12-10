const eventos = [
  { nombre: "Concierto Rock Cali", fecha: "20/12/2026", imagen: "img/concierto1.jpg" },
  { nombre: "Noche de Salsa", fecha: "10/01/2027", imagen: "img/concierto2.jpg" },
  { nombre: "Festival Pop", fecha: "25/01/2027", imagen: "img/concierto3.jpg" }
];

const comprasPorCedula = {};
let indice = 0;
let compraPendiente = null;

const $ = (id) => document.getElementById(id);

function mostrarSeccion(id) {
  $("seccionEventos").classList.add("oculto");
  $("seccionCompra").classList.add("oculto");
  $(id).classList.remove("oculto");
  $("tabEventos").classList.toggle("activa", id === "seccionEventos");
  $("tabCompra").classList.toggle("activa", id === "seccionCompra");
}

function mostrarEvento() {
  const e = eventos[indice];
  $("imgEvento").src = e.imagen;
  $("nombreEvento").textContent = e.nombre;
  $("fechaEvento").textContent = e.fecha;
}

// Llenar la lista de eventos del formulario
eventos.forEach((e) => {
  const op = document.createElement("option");
  op.value = e.nombre;
  op.textContent = e.nombre;
  $("evento").appendChild(op);
});

// LOGIN
$("btnLogin").addEventListener("click", () => {
  if ($("usuario").value === "Operario" && $("clave").value === "Caliventas") {
    $("errorLogin").textContent = "";
    $("vistaLogin").classList.add("oculto");
    $("vistaApp").classList.remove("oculto");
    mostrarSeccion("seccionEventos");
    mostrarEvento();
  } else {
    $("errorLogin").textContent = "Usuario o contraseña incorrectos";
  }
});

// PESTAÑAS
$("tabEventos").addEventListener("click", () => {
  mostrarSeccion("seccionEventos");
  mostrarEvento();
});
$("tabCompra").addEventListener("click", () => mostrarSeccion("seccionCompra"));
$("tabCerrar").addEventListener("click", () => {
  $("vistaApp").classList.add("oculto");
  $("vistaLogin").classList.remove("oculto");
  $("usuario").value = "";
  $("clave").value = "";
});

// CARRUSEL
$("btnAnterior").addEventListener("click", () => {
  indice = (indice - 1 + eventos.length) % eventos.length;
  mostrarEvento();
});
$("btnSiguiente").addEventListener("click", () => {
  indice = (indice + 1) % eventos.length;
  mostrarEvento();
});

// REGISTRAR COMPRA
$("btnRegistrar").addEventListener("click", () => {
  const nombre = $("nombre").value.trim();
  const apellido = $("apellido").value.trim();
  const cedula = $("cedula").value.trim();
  const cantidad = Number($("cantidad").value);

  if (!nombre || !apellido || !cedula || cantidad < 1) {
    $("mensajeCompra").textContent = "Complete todos los campos";
    return;
  }

  const yaComprado = comprasPorCedula[cedula] || 0;
  if (yaComprado + cantidad > 3) {
    $("mensajeCompra").textContent =
      `La cédula ${cedula} solo puede comprar 3 boletas (ya tiene ${yaComprado})`;
    return;
  }

  compraPendiente = { nombre, apellido, cedula, evento: $("evento").value, cantidad };
  $("mensajeCompra").textContent = "";
  $("cajaPago").classList.remove("oculto");
});

// CONFIRMAR PAGO
$("btnConfirmar").addEventListener("click", () => {
  const metodo = $("metodoPago").value;
  if (!metodo) {
    $("mensajeCompra").textContent = "Seleccione un método de pago";
    return;
  }

  const c = compraPendiente;
  comprasPorCedula[c.cedula] = (comprasPorCedula[c.cedula] || 0) + c.cantidad;

  const li = document.createElement("li");
  li.textContent = `${c.nombre} ${c.apellido} (CC ${c.cedula}) - ${c.evento} - ${c.cantidad} boleta(s) - ${metodo}`;
  $("areaCompras").appendChild(li);

  $("nombre").value = "";
  $("apellido").value = "";
  $("cedula").value = "";
  $("cantidad").value = "";
  $("metodoPago").value = "";
  $("cajaPago").classList.add("oculto");
  $("mensajeCompra").textContent = "";
});