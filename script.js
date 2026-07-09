const cosas = [
  "Tu sonrisa",
  "Cómo me miras",
  "Tu forma de abrazarme",
  "Tu risa",
  "Lo atento que eres",
  "Tu paciencia",
  "Tus bromas",
  "Cómo me cuidas",
  "Tu forma de quererme",
  "Cuando me escuchas",
  "Cómo te preocupas por mí",
  "Tu voz",
  "Tu compañía",
  "La paz que me das",
  "Tus locuras",
  "Cómo me haces reír",
  "Tu forma de apoyarme",
  "Lo especial que eres",
  "Nuestros momentos juntos",
  "Que seas tú"
];

const descripciones = [
  "Porque con ella me iluminas mis días.",
  "Porque siento que el mundo se detiene un poquitito.",
  "Porque tus abrazos se sienten como casita.",
  "Porque es una de mis cosas favoritas.",
  "Porque siempre tienes una forma linda de estar presente y darme lechitas con chocolate y pollito.",
  "Porque me aguantas en mis momentos hiperactivos JAJAJA.",
  "Porque contigo todo se vuelve más divertido y funable.",
  "Porque me haces sentir protegida.",
  "Porque tu amor se siente bonito y real.",
  "Porque contigo puedo ser yo.",
  "Porque me encanta cómo te preocupas por mí, preguntándome si comí, si dormí bien o asegurándote de que esté abrigada.",
  "Porque me encanta escucharte.",
  "Porque estar contigo hace todo mejor.",
  "Porque contigo siento calma.",
  "Porque haces que cada momento sea único.",
  "Porque nadie me saca sonrisas como tú.",
  "Porque me impulsas y me acompañas.",
  "Porque tienes algo que te hace único.",
  "Porque cada recuerdo contigo es especial.",
  "Porque de todas las personas, me encanta que seas tú."
];

const cardsContainer = document.getElementById("cardsContainer");
const startBtn = document.getElementById("startBtn");
const content = document.getElementById("content");

startBtn.addEventListener("click", () => {
  content.classList.remove("hidden");
  startBtn.style.display = "none";
  document.querySelector(".hero").style.minHeight = "60vh";
  crearCorazones();
});

cosas.forEach((cosa, index) => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <span>💗</span>
    <h3>${index + 1}. ${cosa}</h3>
    <p>${descripciones[index]}</p>
  `;

  card.addEventListener("click", () => {
    card.classList.toggle("active");
    lanzarCorazon();
  });

  cardsContainer.appendChild(card);
});

function lanzarCorazon() {
  const heart = document.createElement("div");
  heart.classList.add("floating-heart");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}

function crearCorazones() {
  setInterval(lanzarCorazon, 900);
}