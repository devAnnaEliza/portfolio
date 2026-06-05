import storekitCover from "../assets/projects/storekit/storekitcover.png";
import landingCover from "../assets/projects/landing/landing-cover.png";;


export const projects = [
  {
    id: "storekit-core",
    number: "01",
    title: "StoreKit Core",
    type: "sistema de loja virtual modular",
    year: "2026",
    stack: ["React", "FastAPI", "PostgreSQL"],
    description:
      "Sistema reutilizável para lojas virtuais, com catálogo de produtos, carrinho, checkout e estrutura preparada para painel administrativo.",
    demoUrl: "https://storekit-core.vercel.app/",
    githubUrl: "https://github.com/devAnnaEliza/storekit-core",
    image: {
      src: storekitCover,
      alt: "Tela principal do StoreKit Core",
    },
  },
  {
    id: "scheduler-core",
    number: "02",
    title: "Scheduler Core",
    type: "plataforma de agendamentos",
    year: "2026",
    stack: ["React", "FastAPI", "PostgreSQL"],
    description:
      "Aplicação administrativa para organização de agendamentos, clientes, horários e serviços, pensada para pequenas empresas.",
    demoUrl: "#",
    githubUrl: "https://github.com/devAnnaEliza/scheduler-core",
    image: null,
  },
  {
    id: "landing-core",
    number: "03",
    title: "Landing Core",
    type: "estrutura para site institucional reutilizável",
    year: "2026",
    stack: ["React", "Vite", "CSS"],
    description:
      "Estrutura reutilizável para sites institucionais e páginas comerciais, preparada para diferentes identidades visuais.",
    demoUrl: "https://landingcore.vercel.app/",
    githubUrl: "https://github.com/devAnnaEliza/landing-core",
    image: {
      src: landingCover,
      alt: "Tela principal do Landing Core",
    },
  },
  {
    id: "portfolio-pessoal",
    number: "04",
    title: "Portfólio Pessoal",
    type: "site de portfólio personalizado",
    year: "2026",
    stack: ["React", "Vite", "CSS"],
    description:
      "Portfólio editorial e musical desenvolvido com identidade visual autoral, seções interativas, composição responsiva e foco em apresentação profissional.",
    demoUrl: "#",
    githubUrl: "https://github.com/devAnnaEliza/portfolio",
    image: null,
  },
  {
    id: "gerenciamento-de-ferramentas",
    number: "05",
    title: "Gerenciamento de Ferramentas",
    type: "sistema de gestão de ferramentas",
    year: "2026",
    stack: ["React", "FastAPI", "PostgreSQL"],
    description:
      "Sistema para controle e organização de ferramentas, com estrutura pensada para cadastro, consulta, atualização e gestão de informações operacionais.",
    demoUrl: "#",
    githubUrl: "https://github.com/Dev-Team-04/Sistema-de-Gerenciamento-de-Ferramentas",
    image: null,
  },
];