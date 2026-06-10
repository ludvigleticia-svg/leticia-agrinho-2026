function mostrarMensagem() {
    alert(
        "O futuro sustentável depende da união entre tecnologia, produção agrícola e preservação ambiental!"
    );
}

let numero = document.getElementById("numero");
let contador = 0;

let intervalo = setInterval(() => {
    contador += 25;
    numero.textContent = contador.toLocaleString();

    if (contador >= 10000) {
        clearInterval(intervalo);
    }
}, 20);
