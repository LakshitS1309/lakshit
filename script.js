// Gym number from the signboard: country code + number
const WHATSAPP = "919654013040";
const menu = document.getElementById("menu");
menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", document.querySelector("nav").classList.toggle("open"));
});
document.getElementById("bmi")?.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, v = f.w.value / (f.h.value / 100) ** 2;
  const label = v < 18.5 ? "Underweight" : v < 25 ? "Normal range" : v < 30 ? "Overweight" : "Obese range";
  document.getElementById("bmiOut").textContent = `BMI ${v.toFixed(1)}: ${label}. This is only a general guide.`;
});
document.getElementById("enquiry")?.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, out = document.getElementById("formOut");
  if (!WHATSAPP) { out.textContent = "WhatsApp number not set up yet."; return; }
  const text = `Name: ${f.fullname.value}\nPhone: ${f.phone.value}\n${f.msg.value}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
});
// Click a gallery photo to enlarge it; click again or press Esc to close
document.querySelectorAll(".gallery img").forEach(photo => photo.addEventListener("click", () => {
  const box = document.createElement("dialog");
  box.append(photo.cloneNode());
  box.addEventListener("click", () => box.close());
  box.addEventListener("close", () => box.remove());
  document.body.append(box);
  box.showModal();
}));
