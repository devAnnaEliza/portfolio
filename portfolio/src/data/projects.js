import storekitCover from "../assets/projects/storekit/storekitcover.png";
import landingCover from "../assets/projects/landing/landing-cover.png";

export const projectCatalog = [
  {
    id: "loja-roccart",
    title: "Loja Roccart",
    type: "Loja virtual da CIA Roccart",
    stack: ["React", "FastAPI", "PostgreSQL"],
    description: "Loja baseada no StoreKit Core, com catálogo próprio, variações de produto e pedidos pelo WhatsApp.",
    demoUrl: "https://loja-roccart.vercel.app/",
    githubUrl: "https://github.com/devAnnaEliza/loja-roccart",
  },
  {
    id: "storekit-core",
    number: "01",
    title: "StoreKit Core",
    type: "Sistema de loja virtual modular",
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
    id: "elshay-lp",
    title: "El Shay",
    type: "Conceito de site institucional",
    stack: ["React", "TypeScript", "Vite"],
    description: "Estudo de presença digital para uma empresa de engenharia e construção civil.",
    githubUrl: "https://github.com/devAnnaEliza/elshay-lp",
  },
  {
    id: "posicionados_site",
    title: "Posicionados",
    type: "Site para uma comunidade jovem",
    stack: ["JavaScript", "Express", "Supabase"],
    description: "Site para reunir eventos, devocionais e informações da comunidade.",
    demoUrl: "https://posicionados-site.vercel.app/",
    githubUrl: "https://github.com/devAnnaEliza/posicionados_site",
  },
  {
    id: "landing-core",
    number: "03",
    title: "Landing Core",
    type: "Estrutura para site institucional reutilizável",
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
    type: "Site de portfólio personalizado",
    year: "2026",
    stack: ["React", "Vite", "CSS"],
    description:
      "Portfólio editorial e musical desenvolvido com identidade visual autoral, seções interativas, composição responsiva e foco em apresentação profissional.",
    demoUrl: "#",
    githubUrl: "https://github.com/devAnnaEliza/portfolio",
    image: null,
  },
  {
    id: "scheduler-core",
    number: "02",
    title: "Scheduler Core",
    type: "Plataforma de agendamentos",
    year: "2026",
    stack: ["React", "FastAPI", "PostgreSQL"],
    description:
      "Aplicação administrativa para organização de agendamentos, clientes, horários e serviços, pensada para pequenas empresas.",
    demoUrl: "#",
    githubUrl: "https://github.com/devAnnaEliza/scheduler-core",
    image: null,
  },
  {
    id: "conviteinterativo",
    title: "Convite Interativo",
    type: "Convite digital para um evento",
    stack: ["HTML", "CSS", "JavaScript"],
    description: "Experiência de convite com tela de abertura e trilha sonora.",
    githubUrl: "https://github.com/devAnnaEliza/conviteinterativo",
  },
  {
    id: "controlefinanceiro-python",
    title: "Controle Financeiro",
    type: "Aplicativo desktop de controle financeiro",
    stack: ["Python", "Tkinter", "Pandas"],
    description: "Registra entradas e saídas, exibe o saldo e exporta os dados para Excel.",
    githubUrl: "https://github.com/devAnnaEliza/controlefinanceiro-python",
  },
  {
    id: "assistentevirtual-python",
    title: "Assistente por Voz",
    type: "Assistente virtual",
    stack: ["Python", "SpeechRecognition"],
    description: "Projeto de estudo para executar tarefas no computador a partir de comandos de voz.",
    githubUrl: "https://github.com/devAnnaEliza/assistentevirtual-python",
  },
  {
    id: "consumoAPIclimatica-python",
    title: "Consulta de Clima",
    type: "Consulta de clima pelo terminal",
    stack: ["Python", "OpenWeatherMap"],
    description: "Consulta temperatura e condições climáticas de uma cidade usando a API OpenWeatherMap.",
    githubUrl: "https://github.com/devAnnaEliza/consumoAPIclimatica-python",
  },
  {
    id: "desafiopython-b2bflow",
    title: "Desafio b2bflow",
    type: "Automação de mensagens",
    stack: ["Python", "Supabase", "Z-API"],
    description: "Desafio técnico de integração entre um cadastro de contatos e uma API de mensagens.",
    githubUrl: "https://github.com/devAnnaEliza/desafiopython-b2bflow",
  },
  {
    id: "gerenciamento-de-ferramentas",
    number: "05",
    title: "Gerenciamento de Ferramentas",
    type: "Sistema de gestão de ferramentas",
    year: "2026",
    stack: ["Python"],
    description:
      "Sistema para controle e organização de ferramentas, com estrutura pensada para cadastro, consulta, atualização e gestão de informações operacionais.",
    demoUrl: "#",
    githubUrl: "https://github.com/Dev-Team-04/Sistema-de-Gerenciamento-de-Ferramentas",
    image: null,
  },
  {
    id: "projetos_academicos",
    title: "Projetos Acadêmicos",
    type: "Coletânea de estudos",
    description: "Exercícios e projetos desenvolvidos durante a formação em Desenvolvimento Full Stack.",
    githubUrl: "https://github.com/devAnnaEliza/projetos_academicos",
  },
];

const featuredProjectIds = [
  "storekit-core",
  "scheduler-core",
  "landing-core",
  "portfolio-pessoal",
  "gerenciamento-de-ferramentas",
];

export const projects = featuredProjectIds.map((id) =>
  projectCatalog.find((project) => project.id === id),
);
