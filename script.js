const btnCarta = document.getElementById("btnCarta");
const sobre = document.getElementById("sobre");

btnCarta.addEventListener("click", () => {
    sobre.classList.remove("oculto");
    btnCarta.classList.add("ocultar-boton");

   setTimeout(() => {
    document.querySelector(".tapa").style.transform = "rotateX(180deg)";
    sobre.classList.add("abierto");

    setTimeout(() => {
        escribirTexto();
    }, 1000);

}, 500);
});

const texto = `Mi reyna hermosa ❤️

Gracias por estar en mi vida y por hacer mis días más felices.

Te amo muchísimo. ❤️`;

let i = 0;

function escribirTexto() {

    const mensaje = document.getElementById("mensaje");

    if (i < texto.length) {

        const letra = texto.charAt(i);

        mensaje.innerHTML += letra;

        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });

        let velocidad = 35;

        if (letra === "." || letra === "," || letra === "!" || letra === "?") {
            velocidad = 250;
        }

        if (letra === "\n") {
            velocidad = 500;
        }

        i++;

        setTimeout(escribirTexto, velocidad);

    }

}

function crearCorazon(){

    const corazon = document.createElement("div");

    corazon.classList.add("corazon");

    corazon.innerHTML = "❤️";

    corazon.style.left = Math.random() * 100 + "vw";

    corazon.style.fontSize = (15 + Math.random() * 25) + "px";

    corazon.style.animationDuration = (6 + Math.random() * 6) + "s";

    document.getElementById("corazones").appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 12000);

}

setInterval(crearCorazon, 500);

for(let i = 0; i < 80; i++){

    const estrella = document.createElement("div");

    estrella.classList.add("estrella");

    estrella.style.left = Math.random() * 100 + "vw";

    estrella.style.top = Math.random() * 100 + "vh";

    estrella.style.animationDelay = Math.random() * 2 + "s";

    document.getElementById("estrellas").appendChild(estrella);

}