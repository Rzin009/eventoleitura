const formatarDigito = (valor) => String(valor).padStart(2, "0");

function atualizarContador() {
    const dataEvento = new Date("2026-10-09T12:00:00-03:00");
    const agora = new Date();
    let tempo = dataEvento.getTime() - agora.getTime();

    if (tempo < 0) tempo = 0;

    const totalSegundos = Math.floor(tempo / 1000);
    const dias = Math.floor(totalSegundos / 86400);
    const horas = Math.floor((totalSegundos % 86400) / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    const elementos = {
        dias: document.getElementById("dias"),
        horas: document.getElementById("horas"),
        minutos: document.getElementById("minutos"),
        segundos: document.getElementById("segundos")
    };

    if (elementos.dias) elementos.dias.textContent = formatarDigito(dias);
    if (elementos.horas) elementos.horas.textContent = formatarDigito(horas);
    if (elementos.minutos) elementos.minutos.textContent = formatarDigito(minutos);
    if (elementos.segundos) elementos.segundos.textContent = formatarDigito(segundos);
}

atualizarContador();
setInterval(atualizarContador, 1000);


