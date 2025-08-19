function mostrarHoraYFecha() {
    const ahora = new Date();
    
    // Formato de la hora
    const horas = String(ahora.getHours()).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    const segundos = String(ahora.getSeconds()).padStart(2, '0');
    const tiempoCompleto = `${horas}:${minutos}:${segundos}`;
    
    // Formato de la fecha
    const dia = String(ahora.getDate()).padStart(2, '0');
    const mes = String(ahora.getMonth() + 1).padStart(2, '0'); // Los meses en JS van de 0-11
    const anio = ahora.getFullYear();
    const fechaCompleta = `${dia}/${mes}/${anio}`;

    // Actualiza el HTML
    document.getElementById("reloj").innerHTML = tiempoCompleto;
    document.getElementById("fecha").innerHTML = fechaCompleta;
}

// Llama a la función cada segundo
setInterval(mostrarHoraYFecha, 1000);

// Llama una vez al inicio para que el reloj no empiece en blanco
mostrarHoraYFecha();
