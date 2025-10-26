// Script para el reloj digital
let hrs = document.getElementById("hrs");
let min = document.getElementById("min");
let seg = document.getElementById("seg");

setInterval(() => {
    let tiempoActual = new Date();
    hrs.innerHTML = (tiempoActual.getHours() < 10 ? "0" : "") + tiempoActual.getHours();
    min.innerHTML = (tiempoActual.getMinutes() < 10 ? "0" : "") + tiempoActual.getMinutes();
    seg.innerHTML = (tiempoActual.getSeconds() < 10 ? "0" : "") + tiempoActual.getSeconds();
}, 1000);
