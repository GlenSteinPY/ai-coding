// ===== Configuración =====
// Número de WhatsApp en formato internacional (Paraguay +595, sin el 0 inicial).
const WHATSAPP_NUMBER = "595981133051";
const WHATSAPP_MESSAGE =
  "Hola Glen, vi tu sitio web y me gustaría agendar una llamada de diagnóstico para mi clínica dental.";

// Todos los botones con la clase .js-whatsapp abren el chat con el mensaje preparado.
const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
document.querySelectorAll(".js-whatsapp").forEach((el) => {
  el.href = waLink;
  el.target = "_blank";
  el.rel = "noopener";
});

// ===== Navegación: fondo al hacer scroll =====
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// ===== Menú móvil =====
const toggle = document.getElementById("menuToggle");
const links = document.getElementById("navLinks");
const setMenu = (open) => {
  links.classList.toggle("open", open);
  nav.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
};
toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// ===== Aparición suave de elementos =====
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// ===== Año actual en el pie =====
document.getElementById("year").textContent = new Date().getFullYear();
