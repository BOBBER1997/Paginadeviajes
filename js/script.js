const costo_base = 100;
let historial = [];

document.getElementById("btncalcular").addEventListener("click", function(){
    if(!camposrequeridos()){
        return;
    }

    calcularviaje();
});

function calcularviaje(){

    let nombre = document.getElementById("inputnombre").value;
    let destino = document.getElementById("selectdestino").value;
    let dias = parseInt(document.getElementById("inputdias").value);
    let fecha = document.getElementById("inputfecha").value;

    let costo = calcularcosto(destino, dias);
    costo = temporadaalta(fecha, costo);

    let resumen = generarresumen(nombre, destino, dias, fecha, costo);

    // 👉 MOSTRAR RESUMEN
    document.getElementById("divresultado").innerHTML = resumen;

    // 👉 CREAR OBJETO VIAJE
    let viaje = {
        nombre: nombre,
        destino: destino,
        dias: dias,
        fecha: fecha,
        costo: costo
    };

    // 👉 GUARDAR EN ARRAY
    historial.push(viaje);

    // 👉 MOSTRAR HISTORIAL
    mostrarHistorial();
}

function calcularcosto(destino, dias){
    let costototal = costo_base * dias;

    if(destino === "playa"){ costototal += 50; }
    else{ costototal += 20; }

    if(dias > 5){ costototal *= 0.9; }

    return costototal;
}

function generarresumen(nombre, destino, dias, fecha, costo){
    let fechaformateada = new Date(fecha).toLocaleDateString();

    return `
    <h3>Resumen del viaje</h3>
    Nombre: ${nombre} <br>
    Destino: ${destino} <br>
    Días: ${dias} <br>
    Fecha: ${fechaformateada} <br>
    Total: Q${costo} <br>
    `;
}

function camposrequeridos(){ 
    let nombre = document.getElementById("inputnombre").value.trim();
    let destino = document.getElementById("selectdestino").value;
    let dias = document.getElementById("inputdias").value;
    let fecha = document.getElementById("inputfecha").value;

    if(nombre === "" || destino === "" || fecha === "" || dias === ""){
        alert("Completar cuestionario de viaje");
        return false;
    }

    return true;
}

function temporadaalta(fecha, costototal){
    let mes = new Date(fecha).getMonth();

    if(mes === 11){
        costototal += 100;
    }

    return costototal;
}

function mostrarHistorial(){

    let html = "<h3>Historial de viajes</h3>";

    historial.forEach((viaje, index) => {
        html += `
        <div>
            ${index + 1}. ${viaje.nombre} - ${viaje.destino} 
            (${viaje.dias} días) - Q${viaje.costo}
        </div>
        `;
    });

    document.getElementById("divhistorial").innerHTML = html;
}