// Tombol salin di samping alamat. Tanpa JavaScript, alamatnya tetap bisa dipilih dan disalin manual.
for (const row of document.querySelectorAll(".address")) {
  const code = row.querySelector("code");
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Salin";
  button.setAttribute("aria-label", `Salin ${code.textContent}`);
  button.setAttribute("aria-live", "polite");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Tersalin";
      setTimeout(() => (button.textContent = "Salin"), 2000);
    } catch {
      // Browser menolak: pilihkan teksnya supaya tinggal ditekan Ctrl+C.
      getSelection().selectAllChildren(code);
    }
  });
  row.append(button);
}
