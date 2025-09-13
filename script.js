function revealText() {
  const letter = document.getElementById("letter");
  const text = `Kat, sé que muchas veces he insistido en cosas que tal vez no eran justas para ti, 
y quiero pedirte perdón con el corazón abierto. No busco presionarte, 
solo quiero que sepas que estoy aquí, dispuesto a cuidar de ti y a demostrar 
que el amor puede ser distinto, sincero y lleno de respeto.

Eres alguien muy especial para mí, y aunque entiendo tus dudas, 
quiero que sepas que estaré a tu lado con paciencia, sin prisa, 
con la esperanza de que algún día confíes en que valgo la pena. 🤍`;

  letter.innerHTML = "";
  let i = 0;
  letter.style.visibility = "visible";

  const interval = setInterval(() => {
    letter.innerHTML += text.charAt(i);
    i++;
    if (i === text.length) clearInterval(interval);
  }, 40);
}

function launchConfetti() {
  const duration = 1.5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) {
      return clearInterval(interval);
    }
    confetti(Object.assign({}, defaults, {
      particleCount: 50,
      origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 }
    }));
  }, 250);
}

function downloadLetter() {
  const text = `Kat, sé que muchas veces he insistido en cosas que tal vez no eran justas para ti, 
y quiero pedirte perdón con el corazón abierto. No busco presionarte, 
solo quiero que sepas que estoy aquí, dispuesto a cuidar de ti y a demostrar 
que el amor puede ser distinto, sincero y lleno de respeto.

Eres alguien muy especial para mí, y aunque entiendo tus dudas, 
quiero que sepas que estaré a tu lado con paciencia, sin prisa, 
con la esperanza de que algún día confíes en que valgo la pena. 💜`;

  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "CartaParaKat.txt";
  link.click();
}