
const homeScreen = document.getElementById("homeScreen");
const cluesScreen = document.getElementById("cluesScreen");
const clueList = document.getElementById("clueList");
const counter = document.getElementById("counter");

// =====================================
// SUAS SEIS DICAS
// =====================================

const clues = [
  {
    title: "Primeira dica",
    emoji: "⚽",
    description: "Acha que é craque dentro de campo."
  },
  {
    title: "Segunda dica",
    emoji: "💪",
    description: "Tem seus compromissos com a rotina."
  },
  {
    title: "Terceira dica",
    emoji: "😂",
    description: "Não é necessário procurar um palhaço quando ele está por perto."
  },
  {
    title: "Quarta dica",
    emoji: "🎮",
    description: "Seu dedo provavelmente tem mais resistência que muita gente na academia."
  },
  {
    title: "Quinta dica",
    emoji: "🎁",
    description: "Se provocar os outros fosse competição, provavelmente ganharia."
  },
  {
    title: "Sexta dica",
    emoji: "🎄",
    description: "A academia fortalece os músculos, mas não diminui a vontade de provocar."
  }
];

// =====================================
// NAVEGAÇÃO ENTRE AS TELAS
// =====================================

document.getElementById("startButton")
  .addEventListener("click", () => {
    homeScreen.classList.add("hidden");
    cluesScreen.classList.remove("hidden");

    window.scrollTo(0, 0);
  });

document.getElementById("backButton")
  .addEventListener("click", () => {
    cluesScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");

    document.body.classList.remove("tv-mode");

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    window.scrollTo(0, 0);
  });

// =====================================
// MOSTRAR AS DICAS
// =====================================

function renderClues() {
  clueList.innerHTML = "";

  counter.textContent =
    clues.length +
    (clues.length === 1 ? " DICA" : " DICAS");

  if (clues.length === 0) {
    clueList.innerHTML = `
      <div class="empty">
        <div style="font-size:40px">🎁</div>
        Nenhuma dica cadastrada.
      </div>
    `;
    return;
  }

  clues.forEach((clue, index) => {
    const card = document.createElement("article");
    card.className = "clue-card";

    const number = document.createElement("div");
    number.className = "clue-number";
    number.textContent =
      "DICA Nº " + String(index + 1).padStart(2, "0");

    const emoji = document.createElement("div");
    emoji.className = "clue-emoji";
    emoji.textContent = clue.emoji || "🎁";

    const title = document.createElement("h3");
    title.textContent = clue.title;

    const description = document.createElement("p");
    description.className = "clue-description";
    description.textContent = clue.description;

    const reveal = document.createElement("button");
    reveal.className = "reveal-button";
    reveal.textContent = "🎁 REVELAR DICA";

    reveal.addEventListener("click", () => {
      const visible =
        description.classList.toggle("visible");

      reveal.textContent = visible
        ? "🔒 ESCONDER DICA"
        : "🎁 REVELAR DICA";
    });

    card.append(
      number,
      emoji,
      title,
      description,
      reveal
    );

    clueList.appendChild(card);
  });
}

// =====================================
// MODO APRESENTAÇÃO
// =====================================

async function toggleTV() {
  const active =
    document.body.classList.toggle("tv-mode");

  const button = document.getElementById("tvButton");

  if (active) {
    button.textContent = "Sair do modo apresentação";

    if (document.documentElement.requestFullscreen) {
      try {
        await document.documentElement.requestFullscreen();
      } catch (error) {
        console.log("Tela cheia não disponível.");
      }
    }
  } else {
    button.textContent = "📺 Modo apresentação";

    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch (error) {
        console.log("Não foi possível sair da tela cheia.");
      }
    }
  }
}

document.getElementById("tvButton")
  .addEventListener("click", toggleTV);

// Sincronizar modo TV com tela cheia
document.addEventListener("fullscreenchange", () => {
  if (
    !document.fullscreenElement &&
    document.body.classList.contains("tv-mode")
  ) {
    document.body.classList.remove("tv-mode");

    document.getElementById("tvButton").textContent =
      "📺 Modo apresentação";
  }
});

// =====================================
// INICIAR SITE
// =====================================

renderClues();
