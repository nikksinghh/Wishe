(() => {
  "use strict";
  const pageNames = ["welcome", "wishes", "letter", "portrait", "celebration"];
  const photoWelcome = document.getElementById("welcome");
  const nextPortrait = document.getElementById("portrait-next");
  let recipient = "beautiful soul", sender = "Someone who wishes you well", message = "", candlesOut = 0;

  function go(name) {
    if (!pageNames.includes(name)) return;
    document.querySelectorAll(".page").forEach((p) => {
      const active = p.dataset.page === name;
      p.classList.toggle("active", active);
      p.setAttribute("aria-hidden", String(!active));
    });
    document.querySelectorAll(".dot").forEach((d) => d.classList.toggle("active", d.dataset.go === name));
    document.body.classList.toggle("portrait-active", name === "portrait");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (name === "portrait") photoWelcome.hidden = !nextPortrait.hidden;
  }

  document.getElementById("begin-btn").addEventListener("click", () => {
    recipient = document.getElementById("recipient-name").value.trim() || "beautiful soul";
    sender = document.getElementById("sender-name").value.trim() || "Someone who wishes you well";
    message = document.getElementById("custom-message").value.trim();
    document.querySelectorAll(".recipient-output").forEach((el) => { el.textContent = recipient; });
    document.getElementById("sender-output").textContent = sender;
    document.getElementById("letter-sender").textContent = sender;
    document.getElementById("envelope").classList.remove("open");
    document.getElementById("envelope").setAttribute("aria-expanded", "false");
    document.getElementById("letter-hint").textContent = "Tap the envelope to open your letter";
    const custom = document.getElementById("personal-message");
    custom.hidden = !message; custom.textContent = message;
    const letterCustom = document.getElementById("letter-custom");
    letterCustom.hidden = !message; letterCustom.textContent = message;
    go("wishes");
  });
  document.querySelectorAll("[data-go]").forEach((el) => el.addEventListener("click", () => go(el.dataset.go)));
  document.getElementById("envelope").addEventListener("click", (e) => {
    const open = e.currentTarget.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", String(open));
    document.getElementById("letter-hint").textContent = open ? "A little reminder: you are appreciated ♡" : "Tap the envelope to open your letter";
  });
  const observer = new MutationObserver(() => { nextPortrait.hidden = !photoWelcome.hidden; });
  observer.observe(photoWelcome, { attributes: true, attributeFilter: ["hidden"] });
  document.getElementById("portrait-back").addEventListener("click", () => go("letter"));
  nextPortrait.addEventListener("click", () => go("celebration"));

  function confetti() {
    const layer = document.getElementById("confetti-layer");
    const colors = ["#d9b979", "#f3dba9", "#b78cba", "#f0a6a0", "#e8e2d5"];
    for (let i = 0; i < 85; i++) {
      const bit = document.createElement("i"); bit.className = "confetti";
      bit.style.left = `${Math.random() * 100}%`; bit.style.background = colors[i % colors.length];
      bit.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
      bit.style.animationDelay = `${Math.random() * .7}s`; layer.appendChild(bit);
      bit.addEventListener("animationend", () => bit.remove(), { once: true });
    }
  }
  document.querySelectorAll(".candles button").forEach((c) => c.addEventListener("click", () => {
    if (c.classList.contains("off")) return;
    c.classList.add("off"); candlesOut++;
    document.getElementById("candle-hint").textContent = candlesOut === 3 ? "All candles are out. Your wish is on its way! ✨" : `${3 - candlesOut} candle${candlesOut === 2 ? "" : "s"} left. Keep wishing!`;
    if (candlesOut === 3) confetti();
  }));
  document.getElementById("celebrate-btn").addEventListener("click", confetti);
  document.getElementById("restart-btn").addEventListener("click", () => {
    document.getElementById("recipient-name").value = ""; document.getElementById("sender-name").value = ""; document.getElementById("custom-message").value = "";
    document.querySelectorAll(".candles button").forEach((c) => c.classList.remove("off")); candlesOut = 0;
    document.getElementById("candle-hint").textContent = "Tap each candle to make a wish and blow it out.";
    go("welcome");
  });
  go("welcome");
})();
