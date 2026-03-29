const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots");
let current = 0;

slides.forEach((_, i) => {
  const d = document.createElement("div");
  d.classList.add("dot");
  if (i === 0) d.classList.add("active");
  dotsContainer.appendChild(d);
  d.addEventListener("click", () => showSlide(i));
});

function showSlide(i) {
  slides[current].classList.remove("active");
  dotsContainer.children[current].classList.remove("active");
  current = i;
  slides[current].classList.add("active");
  dotsContainer.children[current].classList.add("active");
}

setInterval(() => {
  let next = (current + 1) % slides.length;
  showSlide(next);
}, 4000);




// Burger menu toggle

const btn = document.querySelector(".menu_btn");
const nav = document.querySelector("ul");

btn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  if (isOpen) {
    btn.textContent = "✖";
  } else {
    btn.textContent = "☰";
  }
});




const menu_btn = document.querySelector('.menu_btn');
const navUl = document.querySelector('.nav ul');

menu_btn.addEventListener('click', () => {
  navUl.classList.toggle('nav-open');
  menu_btn.classList.toggle('active');
});
