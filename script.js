const raiz = document.documentElement;
const botao = document.getElementById("tema-btn");

// Tema salvo ou preferência do sistema (padrão: escuro, como no modelo)
let temaSalvo = null;
try {
  temaSalvo = localStorage.getItem("tema");
} catch (e) {}

const prefereClaro = window.matchMedia("(prefers-color-scheme: light)").matches;
aplicarTema(temaSalvo || (prefereClaro ? "light" : "dark"));

function aplicarTema(tema) {
  raiz.setAttribute("data-theme", tema);
  try {
    localStorage.setItem("tema", tema);
  } catch (e) {}
}

botao.addEventListener("click", () => {
  const atual = raiz.getAttribute("data-theme");
  aplicarTema(atual === "dark" ? "light" : "dark");
});
