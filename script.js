const poster = document.querySelector(".poster");
const headlineWords = document.querySelectorAll("#hero-title > span");

let letterIndex = 0;

headlineWords.forEach((word) => {
  const text = word.textContent.trim();
  word.textContent = "";

  [...text].forEach((character) => {
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.style.setProperty("--i", letterIndex);
    const progress = letterIndex / 9;
    const grow = 0.38 + Math.pow(progress, 1.18) * 0.94;
    letter.style.setProperty("--grow", grow.toFixed(3));
    letter.textContent = character;
    word.append(letter);
    letterIndex += 1;
  });
});

if (poster && window.matchMedia("(pointer: fine)").matches) {
  poster.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    poster.style.backgroundPosition = `${x}px ${y}px, ${x}px ${y}px, 0 0`;
  });
}
