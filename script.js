// Typing Effect
const text = "DATA PROCESS ASSOCIATE | FRONTEND DEVELOPER";
let i = 0;
const typing = document.querySelector(".typing");

function typingEffect() {
  if (i < text.length) {
    typing.innerHTML += text.charAt(i);
    i++;
    setTimeout(typingEffect, 50);
  }
}

typing.innerHTML = "";
typingEffect();


// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});