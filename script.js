const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];

function initParticles() {
  for(let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      vx: Math.random() * 2 - 1,
      vy: Math.random() * 2 - 1
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.fill();
    p.x += p.vx;
    p.y += p.vy;

    if(p.x > canvas.width) p.x = 0;
    if(p.x < 0) p.x = canvas.width;
    if(p.y > canvas.height) p.y = 0;
    if(p.y < 0) p.y = canvas.height;
  });
  requestAnimationFrame(drawParticles);
}

initParticles();
drawParticles();

// Header scroll effect//

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Mobile menu toggle //
const btnMenu = document.getElementById("btnMenu");
const btnClose = document.getElementById("btnClose");
const menuMobile = document.getElementById("menuMobile");
const overlayMenu = document.getElementById("overlayMenu");

/* ABRIR */
btnMenu.addEventListener("click", () => {
  menuMobile.classList.add("active");
  overlayMenu.classList.add("active");
});

/* FECHAR PELO X */
btnClose.addEventListener("click", () => {
  menuMobile.classList.remove("active");
  overlayMenu.classList.remove("active");
});

/* FECHAR PELO OVERLAY */
overlayMenu.addEventListener("click", () => {
  menuMobile.classList.remove("active");
  overlayMenu.classList.remove("active");
});

/* FECHAR AO CLICAR NO LINK */
document.querySelectorAll(".menu-mobile a").forEach(link => {
  link.addEventListener("click", () => {
    menuMobile.classList.remove("active");
    overlayMenu.classList.remove("active");
  });
});
