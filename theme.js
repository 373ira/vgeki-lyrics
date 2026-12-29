// Tema mengikuti perangkat sampai tombolnya ditekan. Dimuat di <head> supaya tidak berkedip.
const root = document.documentElement;
const deviceDark = matchMedia("(prefers-color-scheme: dark)");
const saved = localStorage.getItem("vgeki-theme");
if (saved === "light" || saved === "dark") root.dataset.theme = saved;

addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".theme");
  const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : deviceDark.matches);
  const label = () => button.setAttribute("aria-label", isDark() ? "Ganti ke mode terang" : "Ganti ke mode gelap");
  button.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    localStorage.setItem("vgeki-theme", root.dataset.theme);
    label();
  });
  deviceDark.addEventListener("change", label);
  label();
  button.hidden = false;
});
