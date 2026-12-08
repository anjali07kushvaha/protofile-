// Typr Writer
const phrases = [
  "Welcome To This Page",
  "Aspiring Developer",
  "Tech Enthusiast",
  "Code. Debug. Repeat."
];

const typewriter = document.getElementById("typewriter");
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const currentPhrase = phrases[phraseIndex];
  
  if (isDeleting) {
    // Delete character
    typewriter.textContent = currentPhrase.substring(0, charIndex--);
  } else {
    // Type character
    typewriter.textContent = currentPhrase.substring(0, charIndex++);
  }

  // Adjust speed
  let typingSpeed = isDeleting ? 50 : 120;

  if (!isDeleting && charIndex === currentPhrase.length) {
    // Pause at end
    typingSpeed = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // Move to next phrase
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 900;
  }

  setTimeout(typeLoop, typingSpeed);
}

window.onload = typeLoop;
