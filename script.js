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

// ===== Pop-up lead magnet (DEMO) =====
// Solo se activa con ?demo=1 en la dirección. Los datos NO se guardan ni se envían.
// Para pasarlo a producción: conectar el envío del formulario (ver "submitLead") a un
// servicio real (email, Google Sheet o CRM) y quitar la condición de modo demo.
(() => {
  const params = new URLSearchParams(location.search);
  if (!params.has("demo")) return;

  const overlay = document.getElementById("leadMagnet");
  const form = document.getElementById("lmForm");
  const success = document.getElementById("lmSuccess");
  const errorEl = document.getElementById("lmError");
  const closeBtn = document.getElementById("lmClose");
  let opened = false;

  const open = () => {
    if (opened) return;
    opened = true;
    overlay.hidden = false;
    document.body.classList.add("lm-locked");
    requestAnimationFrame(() => overlay.classList.add("open"));
    setTimeout(() => form.querySelector("input").focus(), 350);
  };
  const close = () => {
    overlay.classList.remove("open");
    document.body.classList.remove("lm-locked");
    setTimeout(() => (overlay.hidden = true), 300);
  };

  // Disparadores: a los 15 s (3 s en demo para verlo rápido) o al intentar salir de la página.
  const delay = Number(params.get("delay") || 3) * 1000;
  setTimeout(open, delay);
  document.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget && e.clientY <= 0) open();
  });

  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !overlay.hidden) close(); });

  // Validación simple
  const validators = {
    nombre: (v) => v.trim().length >= 2 || "Escribí tu nombre.",
    whatsapp: (v) => /^0?9\d{8}$/.test(v.replace(/[\s-]/g, "")) || "Revisá tu número de WhatsApp (ej: 981 123 456).",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Revisá tu email.",
  };

  // DEMO: simula el envío. En producción, aquí se enviaría el lead.
  const submitLead = () => new Promise((resolve) => setTimeout(resolve, 900));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorEl.textContent = "";
    let firstError = null;
    for (const [name, check] of Object.entries(validators)) {
      const input = form.elements[name];
      const result = check(input.value);
      input.classList.toggle("invalid", result !== true);
      if (result !== true && !firstError) firstError = { input, msg: result };
    }
    if (firstError) {
      errorEl.textContent = firstError.msg;
      firstError.input.focus();
      return;
    }

    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    btn.textContent = "Enviando…";
    await submitLead();

    document.getElementById("lmName").textContent = form.elements.nombre.value.trim().split(" ")[0];
    form.hidden = true;
    success.hidden = false;
  });
})();
