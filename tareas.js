// Arreglo de tareas
const tareas = [
  { descripcion: "Enviar correo de confirmación", tipo: "simple" },
  { descripcion: "Generar reporte mensual", tipo: "importante" },
  { descripcion: "Procesar pago de nómina", tipo: "critica" },
  { descripcion: "Actualizar caché del sistema", tipo: "simple" },
  { descripcion: "Sincronizar base de datos", tipo: "importante" },
];

// Función para ejecutar una tarea
function ejecutarTarea(tarea, callback) {
  const tiempos = {
    simple: 1000,
    importante: 2000,
    critica: 3000
  };

  // Validación del tipo (por si viene mal escrito)
  const duracion = tiempos[tarea.tipo] || 1000;

  console.log(`Iniciando tarea: ${tarea.descripcion}`);

  setTimeout(() => {
    console.log(`Tarea completada: ${tarea.descripcion}`);

    const lista = document.getElementById("lista");

    const item = document.createElement("li");
    item.textContent = `Tarea completada: ${tarea.descripcion} (${tarea.tipo})`;
    lista.appendChild(item);

    callback();
  }, duracion);
}
