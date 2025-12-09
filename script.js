function calcularCiclos() {
    // 1. OBTENER EL DATO
    let fechaTexto = document.getElementById("fechaInput").value;

    if (!fechaTexto) {
        alert("Por favor, selecciona una fecha primero.");
        return;
    }

    // 2. CONVERTIR A FECHA
    let fechaBase = new Date(fechaTexto + 'T00:00:00');

    // 3. CÁLCULOS
    
    // -- Yaciente (±10 días) --
    let diaMenos10 = sumarDias(fechaBase, -10);
    let diaMas10 = sumarDias(fechaBase, 10);

    // -- Ciclos (±3, ±6, ±9 Meses) --
    // Nota: Reutilizamos sumarMeses pasando números negativos
    let mesMenos3 = sumarMeses(fechaBase, -3);
    let mesMas3   = sumarMeses(fechaBase, 3);
    
    let mesMenos6 = sumarMeses(fechaBase, -6);
    let mesMas6   = sumarMeses(fechaBase, 6);
    
    let mesMenos9 = sumarMeses(fechaBase, -9);
    let mesMas9   = sumarMeses(fechaBase, 9);

    // 4. MOSTRAR RESULTADOS EN EL HTML
    
    // Yaciente
    document.getElementById("diaMenos10").innerText = formatearFecha(diaMenos10);
    document.getElementById("diaMas10").innerText = formatearFecha(diaMas10);
    
    // Ciclos 3 Meses
    document.getElementById("mesMenos3").innerText = formatearFecha(mesMenos3);
    document.getElementById("mesMas3").innerText = formatearFecha(mesMas3);

    // Ciclos 6 Meses
    document.getElementById("mesMenos6").innerText = formatearFecha(mesMenos6);
    document.getElementById("mesMas6").innerText = formatearFecha(mesMas6);

    // Ciclos 9 Meses
    document.getElementById("mesMenos9").innerText = formatearFecha(mesMenos9);
    document.getElementById("mesMas9").innerText = formatearFecha(mesMas9);
}

// --- FUNCIONES AUXILIARES (HELPER METHODS) ---

// Función para sumar o restar días sin modificar la original
function sumarDias(fechaOriginal, dias) {
    let nuevaFecha = new Date(fechaOriginal); // Clonamos la fecha
    nuevaFecha.setDate(nuevaFecha.getDate() + dias);
    return nuevaFecha;
}

// Función para sumar meses sin modificar la original
function sumarMeses(fechaOriginal, meses) {
    let nuevaFecha = new Date(fechaOriginal); // Clonamos la fecha
    nuevaFecha.setMonth(nuevaFecha.getMonth() + meses);
    return nuevaFecha;
}

// Función para dar formato bonito (dd/mm/aaaa)
// Función para dar formato bonito (dd/mm/aaaa + Nombre Mes)
function formatearFecha(fecha) {
    let dia = fecha.getDate();
    let mes = fecha.getMonth() + 1; 
    let anio = fecha.getFullYear();

    // Creamos un array con los nombres en español
    const nombresMeses = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    // Obtenemos el nombre del mes.
    // Usamos fecha.getMonth() directo (sin el +1) porque el array empieza en índice 0,
    // tal como devuelve getMonth() (Enero es 0).
    let nombreMes = nombresMeses[fecha.getMonth()];

    // Agregamos un '0' adelante si es menor a 10 (ej: 5 -> 05)
    if (dia < 10) dia = '0' + dia;
    if (mes < 10) mes = '0' + mes;

    // Retornamos el formato combinado
    return `${dia}/${mes}/${anio} (${nombreMes})`;
}