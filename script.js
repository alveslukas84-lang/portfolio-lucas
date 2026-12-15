// Troca de idioma PT / EN, com memória no localStorage
const i18n = {
  pt: {
    "meta.title": "Lucas Alves | Cibersegurança",
    "meta.desc": "Lucas Alves — estudante de Cibersegurança, com foco em segurança da informação, redes e Linux.",
    "nav.about": "Sobre",
    "nav.education": "Formação",
    "nav.skills": "Skills",
    "nav.projects": "Projetos",
    "nav.contact": "Contato",
    "hero.role": "Estudante de Cibersegurança · Entusiasta de Segurança da Informação · Professor de Inglês",
    "hero.sub": "Aprendendo a proteger sistemas, entender redes e construir software mais seguro.",
    "hero.cta": "Ver projetos",
    "hero.cta2": "Entrar em contato",
    "about.title": "Sobre",
    "about.text": "Professor de inglês com experiência em desenvolver comunicação e confiança em alunos. Hoje estudo Cibersegurança na UniCesumar, com interesse crescente em segurança da informação, redes, gestão de riscos e tecnologias emergentes.",
    "about.text2": "A experiência em educação reforçou minha comunicação, resolução de problemas e habilidades interpessoais, que levo para a área técnica. Busco crescer em ambientes de tecnologia e segurança, aprendendo continuamente.",
    "edu.title": "Formação",
    "edu.cyber": "Tecnólogo em Cibersegurança",
    "edu.cyber.status": "Em andamento",
    "exp.title": "Professor de Inglês",
    "exp.period": "fev. a nov. de 2023",
    "skills.title": "Skills",
    "skills.learning": "(em aprendizado)",
    "skills.english": "Inglês",
    "skills.spanish": "Espanhol",
    "skills.french": "Francês",
    "skills.langs": "Idiomas",
    "level.fluent": "Fluente",
    "level.advanced": "Avançado",
    "projects.title": "Projetos",
    "projects.soon": "Em breve",
    "projects.p1.title": "Projeto em construção",
    "projects.p1.desc": "Ferramentas de segurança em Python e C, documentadas no GitHub.",
    "projects.p2.title": "Projeto em construção",
    "projects.p2.desc": "Laboratórios práticos com TryHackMe e máquinas virtuais.",
    "contact.title": "Contato",
    "contact.text": "Aberto a oportunidades, estágios e conversas sobre segurança da informação.",
    "term.title": "Terminal",
    "term.hint": "Digite help para ver os comandos.",
    "term.clear": "limpar",
    "footer.text": "Feito com HTML, CSS e JS puros",
  },
  en: {
    "meta.title": "Lucas Alves | Cybersecurity",
    "meta.desc": "Lucas Alves — Cybersecurity student focused on information security, networking and Linux.",
    "nav.about": "About",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "hero.role": "Cybersecurity Student · Information Security Enthusiast · English Teacher",
    "hero.sub": "Learning to protect systems, understand networks and build safer software.",
    "hero.cta": "View projects",
    "hero.cta2": "Get in touch",
    "about.title": "About",
    "about.text": "English teacher with experience helping students build communication skills and confidence. I am currently studying Cybersecurity at UniCesumar, with a growing interest in information security, networking, risk management and emerging technologies.",
    "about.text2": "My background in education strengthened my communication, problem-solving and interpersonal skills, which I bring to the technical field. I am looking to grow in technology and security, learning continuously.",
    "edu.title": "Education",
    "edu.cyber": "Associate Degree in Cybersecurity",
    "edu.cyber.status": "In progress",
    "exp.title": "English Teacher",
    "exp.period": "Feb to Nov 2023",
    "skills.title": "Skills",
    "skills.learning": "(learning)",
    "skills.english": "English",
    "skills.spanish": "Spanish",
    "skills.french": "French",
    "skills.langs": "Languages",
    "level.fluent": "Fluent",
    "level.advanced": "Advanced",
    "projects.title": "Projects",
    "projects.soon": "Coming soon",
    "projects.p1.title": "Project in progress",
    "projects.p1.desc": "Security tools in Python and C, documented on GitHub.",
    "projects.p2.title": "Project in progress",
    "projects.p2.desc": "Hands-on labs with TryHackMe and virtual machines.",
    "contact.title": "Contact",
    "contact.text": "Open to opportunities, internships and conversations about information security.",
    "term.title": "Terminal",
    "term.hint": "Type help to see the commands.",
    "term.clear": "clear",
    "footer.text": "Built with plain HTML, CSS and JS",
  },
};

let lang = localStorage.getItem("lang") || (navigator.language.startsWith("en") ? "en" : "pt");

function setMeta(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute("content", value);
}

function applyLang(next) {
  lang = next;
  const dict = i18n[next];
  document.documentElement.lang = next === "pt" ? "pt-BR" : "en";
  document.title = dict["meta.title"];
  setMeta('meta[name="description"]', dict["meta.desc"]);
  setMeta('meta[property="og:title"]', dict["meta.title"]);
  setMeta('meta[property="og:description"]', dict["meta.desc"]);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  localStorage.setItem("lang", next);
  // Avisa outros módulos (ex.: terminal.js) para atualizarem seus textos
  window.dispatchEvent(new CustomEvent("langchange", { detail: next }));
}

document.getElementById("langToggle").addEventListener("click", () => {
  applyLang(lang === "pt" ? "en" : "pt");
});

// Efeito de digitação no prompt do hero
function typeWhoami() {
  const el = document.getElementById("typed");
  const text = "whoami";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.textContent = "";
  let i = 0;
  const tick = () => {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, 110);
  };
  setTimeout(tick, 400);
}

// Revelar seções ao rolar (só ativo quando há JS; sem JS o conteúdo fica visível)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
applyLang(lang);
typeWhoami();
