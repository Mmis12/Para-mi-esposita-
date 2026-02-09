const corazon = document.getElementById("corazon");
const textos = document.querySelectorAll(".texto");

// Ritmo cardíaco real
const bpm = 72;
const intervalo = 60000 / bpm;

setInterval(() => {
    // Latido
    corazon.style.transform = "scale(1.1)";
    textos.forEach(t => t.classList.add("brillo"));

    setTimeout(() => {
        corazon.style.transform = "scale(1)";
        textos.forEach(t => t.classList.remove("brillo"));
    }, 160);

}, intervalo);
let lluviaActiva = null;

function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon-lluvia");
    corazon.innerText = "❤️";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = (12 + Math.random() * 10) + "px";
    corazon.style.animationDuration = (3 + Math.random() * 2) + "s";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 5000);
}
const musica = document.getElementById("musica");
const boton = document.getElementById("iniciar");

boton.addEventListener("click", () => {
    musica.volume = 0.4;

    musica.play()
        .then(() => {
            console.log("🎵 Música iniciada");
            lluviaActiva = setInterval(crearCorazon, 120);
            boton.classList.add("fade-out");

setTimeout(() => {
    boton.style.display = "none";
}, 800);
            musica.loop = true;
        })
        .catch(err => {
            console.log("❌ Error:", err);
        });
});