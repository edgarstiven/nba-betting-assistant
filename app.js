const fixedList = "Lista fija: Lakers—Luka Dončić (puntos), Austin Reaves (puntos), Walker Kessler (rebotes); Spurs—Victor Wembanyama (puntos y rebotes), Stephon Castle (puntos); Trail Blazers—Deni Avdija (puntos y rebotes), Donovan Clingan (rebotes); Suns—Devin Booker (puntos), Collin Gillespie (asistencias); Knicks—Mikal Bridges (puntos/rebotes alternativos); 76ers condicional—Tyrese Maxey (puntos), VJ Edgecombe (rebotes); Jaylen Brown (puntos solo si LeBron James o Joel Embiid descansan).";

const base = "Analiza la NBA de hoy. " + fixedList + " Verifica calendario, roster/equipo actual, lesiones y disponibilidad, titulares confirmados, minutos esperados, estadísticas recientes y cuotas/líneas reales de Appuesta. No inventes datos ni cuotas. Usa solo estos jugadores. Si falta evidencia o valor, recomienda no apostar. No garantices resultados.";

function openChat(extra) {
  const q = encodeURIComponent(base + " " + extra);
  window.open("https://chatgpt.com/?q=" + q, "_blank", "noopener");
}

document.getElementById("conservative").addEventListener("click", () =>
  openChat("Prepara una sola combinada conservadora con líneas alternativas reducidas, explicando cada fundamento y riesgo.")
);

document.getElementById("normal").addEventListener("click", () =>
  openChat("Prepara una combinada normal, con líneas menos reducidas que la conservadora. Explica fundamentos y riesgos.")
);

document.getElementById("review").addEventListener("click", () =>
  openChat("Primero revisa el calendario y la lista fija; no propongas apuestas hasta verificar los datos.")
);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}