"use strict";

const messages = {
  en: ["Language", "Can you match my score?", "Level", "Move limit", "Finish in this many moves or fewer. If the game isn’t installed, copy the code, then use Challenge code on the home screen after installation.", "Open challenge", "Get Harbor Sort on Google Play", "Copy code", "Copied!", "Select and copy the code", "Invalid challenge", "Ask your friend for a new link."],
  tr: ["Dil", "Skorumu yakalayabilir misin?", "Seviye", "Hamle sınırı", "Bu kadar hamlede veya daha azında bitir. Oyun yüklü değilse kodu kopyala. Yükledikten sonra ana ekranda Davet kodu’na dokun.", "Meydan okumayı aç", "Google Play’den indir", "Kodu kopyala", "Kopyalandı!", "Kodu seçip kopyala", "Geçersiz meydan okuma", "Arkadaşından yeni bir bağlantı iste."],
  es: ["Idioma", "¿Puedes igualar mi marca?", "Nivel", "Máximo de jugadas", "Termina en estas jugadas o menos. Si no tienes el juego, copia el código. Tras la instalación, toca Código de desafío en Inicio.", "Abrir el reto", "Descargar en Google Play", "Copiar código", "¡Copiado!", "Selecciona y copia el código", "Reto no válido", "Pide otro enlace a tu amigo."],
  pt: ["Idioma", "Consegue igualar minha marca?", "Nível", "Limite de jogadas", "Termine com esse número de jogadas ou menos. Se ainda não tiver o jogo, copie o código. Após instalar, toque em Código do desafio na tela inicial.", "Abrir desafio", "Baixar no Google Play", "Copiar código", "Copiado!", "Selecione e copie o código", "Desafio inválido", "Peça um novo link ao seu amigo."],
  fr: ["Langue", "Peux-tu égaler mon score ?", "Niveau", "Coups maximum", "Termine en autant de coups ou moins. Si tu n’as pas encore le jeu, copie le code. Après l’installation, ouvre Code du défi sur l’accueil.", "Ouvrir le défi", "Télécharger sur Google Play", "Copier le code", "Copié !", "Sélectionne et copie le code", "Défi invalide", "Demande un nouveau lien à ton ami."],
  de: ["Sprache", "Schaffst du das auch?", "Level", "Maximale Züge", "Schließe das Level mit genauso vielen oder weniger Zügen ab. Kopiere den Code und gib ihn nach der Installation unter Duellcode im Startmenü ein.", "Herausforderung öffnen", "Bei Google Play herunterladen", "Code kopieren", "Kopiert!", "Code markieren und kopieren", "Ungültige Herausforderung", "Bitte um einen neuen Link."],
  id: ["Bahasa", "Bisa menyamai skorku?", "Level", "Batas langkah", "Selesaikan level dengan jumlah langkah yang sama atau lebih sedikit. Jika game belum terpasang, salin kodenya. Setelah memasang game, buka Kode tantangan di beranda.", "Buka tantangan", "Unduh di Google Play", "Salin kode", "Disalin!", "Pilih dan salin kode", "Tantangan tidak valid", "Minta tautan baru dari temanmu."]
};

// Only numeric fields from this page are ever passed to the app.
function invitation(query) {
  if (typeof limits === "undefined" || query.length > 48) return null;
  const parts = query.match(/^\?level=([1-9]\d{0,5})&moves=([1-9]\d{0,5})$/);
  const reversed = query.match(/^\?moves=([1-9]\d{0,5})&level=([1-9]\d{0,5})$/);
  if (!parts && !reversed) return null;
  const level = Number(parts ? parts[1] : reversed[2]);
  const moves = Number(parts ? parts[2] : reversed[1]);
  const bounds = limits[level - 1];
  return bounds && moves >= bounds[0] && moves <= bounds[1] ? { level, moves } : null;
}

const el = id => document.getElementById(id);
const choice = el("language");
const challenge = location.hash ? null : invitation(location.search);
const preferred = (navigator.languages || [navigator.language]).map(s => s.split("-")[0].toLowerCase());
choice.value = preferred.find(lang => Object.prototype.hasOwnProperty.call(messages, lang)) || "en";

function render() {
  const t = messages[choice.value];
  choice.setAttribute("aria-label", t[0]);
  document.documentElement.lang = choice.value;
  document.title = "Harbor Sort · " + (challenge ? t[1] : t[10]);
  el("title").textContent = challenge ? t[1] : t[10];
  el("note").textContent = challenge ? t[4] : t[11];
  el("play").textContent = t[6];
  if (!challenge) return;
  const {level, moves} = challenge;
  el("levelLabel").textContent = t[2];
  el("movesLabel").textContent = t[3];
  el("level").textContent = level;
  el("moves").textContent = moves;
  el("code").textContent = "HS-" + level + "-" + moves;
  el("copyLabel").textContent = t[7];
  el("open").href = "harborsort://challenge/" + level + "?moves=" + moves;
  el("open").textContent = t[5];
  el("score").hidden = el("open").hidden = el("copy").hidden = false;
}

choice.addEventListener("change", render);
el("copy").addEventListener("click", async () => {
  if (!challenge) return;
  try {
    await navigator.clipboard.writeText(el("code").textContent);
    el("copyLabel").textContent = messages[choice.value][8];
  } catch {
    const range = document.createRange();
    range.selectNodeContents(el("code"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    el("copyLabel").textContent = messages[choice.value][9];
  }
});
render();
