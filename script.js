function showPage() {
  const page = location.hash.slice(1) || "home";
  document.querySelectorAll("section").forEach(s => {
    s.hidden = s.id !== page;
  });
}
window.addEventListener("hashchange", showPage);
showPage();

document.querySelector("#form").addEventListener("submit", e => {
  e.preventDefault();
  document.querySelector("#message").textContent = "Demo only: nothing was sent.";
});