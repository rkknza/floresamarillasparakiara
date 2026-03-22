/* ===================== script.js ===================== */
const texto = `Kiara… 🌼💛\n\nSé que quizás esto no es mucho… y que tal vez no es un regalo físico como los que normalmente se dan…\npero créeme que tiene un significado muy especial para mí.\n\nEse regalo del lunes que te dije, es algo que tiene q ver con esta fecha, no es algo cualquiera…\nes algo que elegí pensando en esta fecha tan bonita de las flores amarillas 🌼\ny sobre todo… pensando en ti.\n\nNo quiero que pienses ni por un segundo que me olvidé de ti…\nporque la verdad es completamente lo contrario, sino que el tiempo me gano, espero puedas perdonarme.\nDesde antes ya estaba pensando en qué podía hacer para sacarte una sonrisa,\naunque sea con algo sencillo, pero sincero.\n\nA veces no se trata de cuánto cuesta algo…\nsino del por qué lo haces, del cariño que le pones\ny de lo que esa persona significa para ti.\n\nY tú… eres alguien muy especial para mí ✨\nalguien que ilumina todo, así como estas flores amarillas 💛\n\nPuede que no sea perfecto,\npero es real… y viene desde el corazón.\n\nNo olvides eso nunca…\n\nTe quiero mucho, Kiara 🌼💛✨`;

function iniciarSorpresa() {
  escribirTexto();
}

function escribirTexto() {
  const contenedor = document.getElementById("mensaje");
  contenedor.innerHTML = "";
  let i = 0;

  function escribir() {
    if (i < texto.length) {
      contenedor.innerHTML += texto[i] === '\n' ? '<br>' : texto[i];
      i++;
      setTimeout(escribir, 25);
    }
  }

  escribir();
}

function crearFlor() {
  const flor = document.createElement("div");
  flor.classList.add("flower-fall");
  flor.style.left = Math.random() * window.innerWidth + "px";
  flor.style.animationDuration = (Math.random() * 3 + 2) + "s";
  document.body.appendChild(flor);
  setTimeout(() => flor.remove(), 5000);
}

setInterval(crearFlor, 200);