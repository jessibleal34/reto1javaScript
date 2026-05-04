// 1. Declarar el arreglo de tareas
const tareas = [
    { descripcion: "Limpiar el escritorio", tipo: "simple" },
    { descripcion: "Preparar presentación técnica", tipo: "importante" },
    { descripcion: "Arreglar bug en producción", tipo: "critica" }
];

// 2. Función ejecutarTarea con setTimeout dinámico
function ejecutarTarea(tarea, callback) {
    let tiempo;

    // Asignar duración según el tipo
    switch (tarea.tipo) {
        case "simple": tiempo = 1000; break;
        case "importante": tiempo = 2000; break;
        case "critica": tiempo = 3000; break;
        default: tiempo = 1000;
    }

    setTimeout(() => {
        console.log(`Tarea completada: [${tarea.descripcion}] (Tipo: ${tarea.tipo})`);
        callback();
    }, tiempo);
}

// 3. Función de registro final
function registroFinal() {
    console.log("Todas las tareas han sido registradas exitosamente.");
}

// 4. Ejecución controlada de las tareas
let tareasTerminadas = 0;

console.log("Iniciando registro de tareas...");

tareas.forEach((tarea) => {
    ejecutarTarea(tarea, () => {
        tareasTerminadas++;
        
        // Verificamos si esta fue la última tarea en terminar
        if (tareasTerminadas === tareas.length) {
            registroFinal();
        }
    });
});
