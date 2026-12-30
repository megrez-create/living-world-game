// XアカウントURLはここを変更してください（例: https://x.com/your_account）
const X_ACCOUNT_URL = "https://x.com/Megrezai989";
const xLink = document.getElementById("xLink");
if (xLink) xLink.href = X_ACCOUNT_URL;

const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");
menuToggle?.addEventListener("click", () => nav.classList.toggle("open"));
function showPage(id) {
  document.querySelectorAll(".page").forEach(page => page.classList.toggle("active", page.id === id));
  document.querySelectorAll("nav a").forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + id));
  nav.classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener("click", event => {
  const id = link.getAttribute("href").slice(1);
  if (document.getElementById(id)?.classList.contains("page")) { event.preventDefault(); history.replaceState(null,"","#"+id); showPage(id); }
}));
window.addEventListener("hashchange", () => showPage(location.hash.slice(1) || "home"));
showPage(location.hash.slice(1) || "home");

const holdButton = document.getElementById("holdButton");
const timer = document.getElementById("timer");
const status = document.getElementById("holdStatus");
let start = 0, raf = 0, holding = false;
function renderTimer() {
  if (!holding) return;
  timer.innerHTML = ((performance.now() - start) / 1000).toFixed(3) + "<span>s</span>";
  raf = requestAnimationFrame(renderTimer);
}
function beginHold(event) {
  if (holding) return;
  event.preventDefault();
  holding = true;
  start = performance.now();
  holdButton.classList.add("pressing");
  status.textContent = "計測中…";
  holdButton.setPointerCapture?.(event.pointerId);
  cancelAnimationFrame(raf);
  renderTimer();
}
function endHold() {
  if (!holding) return;
  holding = false;
  cancelAnimationFrame(raf);
  const seconds = (performance.now() - start) / 1000;
  timer.innerHTML = seconds.toFixed(3) + "<span>s</span>";
  holdButton.classList.remove("pressing");
  status.textContent = "計測結果：" + seconds.toFixed(3) + "秒";
}
holdButton?.addEventListener("pointerdown", beginHold);
holdButton?.addEventListener("pointerup", endHold);
holdButton?.addEventListener("pointercancel", endHold);
holdButton?.addEventListener("lostpointercapture", endHold);
document.getElementById("resetTimer")?.addEventListener("click", () => {
  holding = false; cancelAnimationFrame(raf); timer.innerHTML = '0.000<span>s</span>';
  holdButton.classList.remove("pressing"); status.textContent = "ボタンを押し続けて、離すと計測が止まります。";
});