// Dynamické vloženie topbar.html na každú podstránku
fetch("topbar.html")
  .then(response => response.text())
  .then(html => {
      document.body.insertAdjacentHTML("afterbegin", html);
      inicializujStav();
  })
  .catch(error => {
      console.error("Topbar could not be loaded. Run the website using a local web server (for example Live Server)", error);
  });

function inicializujStav() {
    // 1. Obnovenie temy z localStorage
    const ulozenaTema = localStorage.getItem("tema");
    if (ulozenaTema === "dark") {
        document.body.classList.add("dark-mode");
    }

    const temaBtn = document.getElementById("temaBtn");
    if (temaBtn) {
        temaBtn.onclick = () => {
            document.body.classList.toggle("dark-mode");
            const jeTmavy = document.body.classList.contains("dark-mode");
            localStorage.setItem("tema", jeTmavy ? "dark" : "light");
        };
    }

    // 2. Overenie prihlasenia zo servera (cookie sa posiela automaticky)
    const stavEl = document.getElementById("stavPrihlasenia");
    if (!stavEl) return;

    fetch("/api/me")
        .then(res => res.ok ? res.json() : null)
        .then(data => {
            if (data && data.prihlaseny) {
                stavEl.innerHTML = `Prihlaseny: <strong>${data.pouzivatel.meno}</strong> `;
                const odhlasitBtn = document.createElement("button");
                odhlasitBtn.textContent = "Odhlasit";
                odhlasitBtn.onclick = () => {
                    fetch("/api/odhlasenie", { method: "POST" })
                        .then(() => location.reload());
                };
                stavEl.appendChild(odhlasitBtn);
            } else {
                stavEl.innerHTML = '<a href="prihlasenie.html">Neprihlaseny</a>';
            }
        });
}

// Script z podstránky javascript.html
document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("changeButton");
    const message = document.getElementById("message");

    if (button && message) {
        button.addEventListener("click", () => {
            message.textContent = "Dobry den";
            if (birdImage) {
                birdImage.style.display = "block";
            }
        });
    }

    const nameInput = document.getElementById("nameInput");
    const output = document.getElementById("output");

    if (nameInput && output) {
        nameInput.addEventListener("input", () => {
            const name = nameInput.value;
            output.textContent = `Hello, ${name}!`;
        });
    }
});