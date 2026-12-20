// ===== Teléfono: editá solo estas dos líneas cuando tengas el número =====
// Mientras estén vacías se muestra 000 000-0000 y los botones no llaman a ningún lado.
// Cómo se muestra el número en la página (por ejemplo: "291 400-0000").
const TELEFONO_VISIBLE = "";
// Número completo para llamadas y WhatsApp, solo dígitos con código de país (por ejemplo: "5492914000000").
const TELEFONO_INTERNACIONAL = "";
// ==========================================================

const MENSAJE_WHATSAPP = "Hola, quería hacer una consulta para la cerrajería.";

function configurarTelefono() {
  if (!TELEFONO_INTERNACIONAL) return;
  const digitos = TELEFONO_INTERNACIONAL.replace(/\D/g, "");
  document.querySelectorAll('[data-tel="texto"]').forEach((el) => {
    el.textContent = TELEFONO_VISIBLE || `+${digitos}`;
  });
  document.querySelectorAll('[data-tel="llamada"]').forEach((el) => {
    el.href = `tel:+${digitos}`;
  });
  document.querySelectorAll('[data-tel="whatsapp"]').forEach((el) => {
    el.href = `https://wa.me/${digitos}?text=${encodeURIComponent(MENSAJE_WHATSAPP)}`;
    el.target = "_blank";
    el.rel = "noopener";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  configurarTelefono();
  document.getElementById("anio").textContent = new Date().getFullYear();
});
