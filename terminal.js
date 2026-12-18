// Terminal simulado: só responde com textos que já existem na página.
// Usa textContent (nunca innerHTML) para não injetar nada no DOM.
// O histórico é guardado como dados e redesenhado no idioma atual,
// então a troca PT/EN atualiza também o que já foi impresso.

const termText = {
  pt: {
    welcome: "Bem-vindo. Digite help para ver os comandos.",
    help: "Comandos disponíveis:\n  help        mostra esta lista\n  whoami      quem é o Lucas\n  formacao    formação e experiência\n  skills      competências\n  projetos    status dos projetos\n  contato     como entrar em contato\n  clear       limpa o terminal",
    whoami: "Lucas Alves — estudante de Cibersegurança, tentando com foco em segurança da informação, redes e Linux.",
    formacao: "Tecnólogo em Cibersegurança · UniCesumar · em andamento\nProfessor de Inglês · KNN Idiomas · fev. a nov. de 2023",
    skills: "Cibersegurança · Linux · Redes · Python · C (em aprendizado)\nIdiomas: Inglês (fluente) · Espanhol (avançado) · Francês (avançado)",
    projetos: "Projetos em construção. Acompanhe a seção #projetos.",
    contato: "LinkedIn: https://www.linkedin.com/in/lucas-alves-1a989b146/",
    notFound: (cmd) => `comando não encontrado: ${cmd}. Digite help.`,
  },
  en: {
    welcome: "Welcome. Type help to see the commands.",
    help: "Available commands:\n  help        show this list\n  whoami      who Lucas is\n  formacao    education and experience\n  skills      skills\n  projetos    project status\n  contato     how to get in touch\n  clear       clear the terminal",
    whoami: "Lucas Alves — Cybersecurity student focused on information security, networking and Linux.",
    formacao: "Associate Degree in Cybersecurity · UniCesumar · in progress\nEnglish Teacher · KNN Idiomas · Feb to Nov 2023",
    skills: "Cybersecurity · Linux · Networking · Python · C (learning)\nLanguages: English (fluent) · Spanish (advanced) · French (advanced)",
    projetos: "Projects in progress. Check the #projetos section.",
    contato: "LinkedIn: https://www.linkedin.com/in/lucas-alves-1a989b146/",
    notFound: (cmd) => `command not found: ${cmd}. Type help.`,
  },
};

const output = document.getElementById("termOutput");
const form = document.getElementById("termForm");
const input = document.getElementById("termInput");

const history = [];
let historyIndex = -1;

// Cada entrada é um dado, não texto: o texto é gerado na hora de desenhar
// Tipos: welcome | cmd (texto digitado) | out (resposta de comando) | notFound (cmd desconhecido)
let entries = [{ type: "welcome" }];

function currentLang() {
  return localStorage.getItem("lang") === "en" ? "en" : "pt";
}

function addLine(text, className = "") {
  const div = document.createElement("div");
  div.className = "line " + className;
  div.textContent = text;
  output.appendChild(div);
}

// Desenha tudo do zero no idioma atual
function render() {
  const t = termText[currentLang()];
  output.textContent = "";
  entries.forEach((entry) => {
    switch (entry.type) {
      case "welcome": addLine(t.welcome, "muted"); break;
      case "cmd": addLine("lucas@sec:~$ " + entry.text, "cmd"); break;
      case "out": addLine(t[entry.key]); break;
      case "notFound": addLine(t.notFound(entry.text), "err"); break;
    }
  });
  output.scrollTop = output.scrollHeight;
}

const commands = ["help", "whoami", "formacao", "skills", "projetos", "contato"];

function run(raw) {
  const cmd = raw.trim().toLowerCase();

  if (cmd === "clear") {
    clearOutput();
    return;
  }

  entries.push({ type: "cmd", text: raw });
  if (!cmd) {
    render();
    return;
  }

  if (commands.includes(cmd)) {
    entries.push({ type: "out", key: cmd });
  } else {
    entries.push({ type: "notFound", text: raw.trim() });
  }
  render();
}

// Limpa a tela e volta a mostrar a mensagem inicial, como ao abrir a página
function clearOutput() {
  entries = [{ type: "welcome" }];
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = input.value;
  if (value.trim()) history.unshift(value);
  historyIndex = -1;
  run(value);
  input.value = "";
});

// Setas para cima e para baixo percorrem o histórico
input.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && history.length) {
    historyIndex = Math.min(historyIndex + 1, history.length - 1);
    input.value = history[historyIndex];
    e.preventDefault();
  } else if (e.key === "ArrowDown") {
    historyIndex = Math.max(historyIndex - 1, -1);
    input.value = historyIndex === -1 ? "" : history[historyIndex];
    e.preventDefault();
  }
});

// Botão limpar: mesmo efeito do comando clear
document.getElementById("termClear").addEventListener("click", () => {
  clearOutput();
  input.focus();
});

// Clicar em qualquer parte do terminal foca o input (sem atrapalhar a seleção de texto)
document.querySelector(".term").addEventListener("click", () => {
  if (!window.getSelection().toString()) input.focus();
});

// Troca de idioma (disparado por script.js): redesenha o terminal
window.addEventListener("langchange", render);

// Mensagem inicial
render();
