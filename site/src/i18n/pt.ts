import type { Locale } from "./types";
import type { SiteData } from "../data";

const ptData: SiteData = {
  name: "Moizes Almeida",
  fullName: "Moizés Henriques da Silva Almeida",
  tagline:
    "Engenheiro interdisciplinar construindo nas fronteiras entre tecnologia, design e o mundo natural.",
  location: "Somerville, MA",
  origin: "Alexandria/RN, Brasil",
  email: "moizes.almeida@tufts.edu",
  emailAlt: "moizes.henriques@gmail.com",
  phone: "(781) 921-8892",
  github: "moizeshenriques",
  linkedin: "moizeshenriques",

  now: [
    { kind: "estudando", text: "Graduando em CS na Tufts." },
    {
      kind: "ensinando",
      text: "TF de Planejamento da disciplina de sistemas com 150 alunos.",
    },
    {
      kind: "lendo",
      text: "Artigos sobre RPC eficiente em memória; e um manual de cultivo de tomates.",
    },
  ],

  experience: {
    relevant: [
      {
        role: "Estagiário de Engenharia de Software",
        org: "Freepoint Commodities",
        where: "Stamford, CT",
        when: "Jun – Ago 2025",
        bullets: [
          "Reconstruí a UI principal de uma plataforma legada de trading de commodities em C# com Angular + TypeScript + SCSS, desbloqueando o desenvolvimento de novos recursos.",
          "Refatorei stored procedures SQL de alto volume, reduzindo o tempo de consulta de relatórios bancários de 4 minutos para 15 segundos.",
          "Implementei recursos avançados no AG Grid — filtros multi-coluna, alternância de contas, exportações dinâmicas, renderizadores customizados — usados diariamente por traders.",
          "Integrei permissões baseadas em papel de usuário no frontend e no backend ASP.NET Core, reforçando segurança e controle de acesso a dados financeiros sensíveis.",
        ],
        stack: ["Angular", "TypeScript", "C#", "ASP.NET Core", "SQL", "SCSS"],
      },
      {
        role: "Estagiário de Desenvolvimento de Software",
        org: "MassEnergize",
        where: "Remoto — Massachusetts",
        when: "Mai – Ago 2024",
        bullets: [
          "Desenvolvi funcionalidades para um app React Native de sustentabilidade usado por mais de 25 comunidades; retenção +15%.",
          "Reduzi a taxa de crashes em 30% por meio de revisões de código, debugging e testes beta multiplataforma.",
          "Coordenei especificações, prioridades de bugs e fluxos de CI/CD — ciclos de deploy 25% mais rápidos.",
        ],
        stack: ["React Native", "JavaScript", "Git", "CI/CD"],
      },
      {
        role: "Teaching Fellow — Estrutura de Máquina & Linguagem de Montagem",
        org: "Tufts CS",
        when: "Ago 2025 – Presente",
        note: "TF de Planejamento: coordeno mais de 30 monitores em um curso de sistemas para 150 alunos; oriento sobre C, x86-64, GDB/Valgrind; escrevo suítes de testes e aprimoro especificações de atividades.",
      },
      {
        role: "Analista de Desenvolvimento",
        org: "BRASA — Brazilian Student Association",
        where: "Remoto",
        when: "Jul – Out 2022",
        bullets: [
          "Desenvolvi ferramentas de frontend com uma equipe de cinco pessoas para a plataforma do maior evento de estudantes brasileiros do mundo.",
        ],
        stack: ["React", "JavaScript", "CSS"],
      },
    ],
    other: [
      {
        role: "Monitor — Estrutura de Máquina & Linguagem de Montagem",
        org: "Tufts CS",
        when: "Ago 2024 – Jul 2025",
        note: "Revisões de código para mais de 150 alunos; co-desenvolvi atividades e avaliações com o professor e a equipe de monitores.",
      },
      {
        role: "Monitor — Introdução à Ciência da Computação",
        org: "Tufts CS",
        when: "Ago 2023 – Mai 2024",
        note: "Revisões de código para mais de 300 alunos de introdução; colaborei em conteúdo, atividades e avaliações do curso.",
      },
      {
        role: "Tutor — Português, Cálculo I, Introdução à CS",
        org: "Tufts StAAR Center",
        when: "Ago 2023 – Jul 2025",
        note: "Dois anos de tutoria individual pelo Centro de Recursos Acadêmicos e Acessibilidade Estudantil.",
      },
      {
        role: "Vice-Presidente",
        org: "BRASA na Tufts",
        when: "Mai 2023 – Mai 2025",
        note: "Lideração de programação cultural e engajamento comunitário pela Associação de Estudantes Brasileiros — mais de 10 eventos por ano, crescimento de ~35% nos membros, parceria contínua com o Departamento de Línguas Românicas.",
      },
      {
        role: "Consultor Internacional de Pares (Graduação)",
        org: "Centro Internacional da Tufts",
        when: "Mai 2023 – Mai 2024",
        note: "Reuniões quinzenais de apoio para mais de 70 estudantes internacionais; elaboração de materiais de integração com uma equipe de 7 pessoas.",
      },
      {
        role: "Mentor — BRASA Pré-Foundations",
        org: "BRASA",
        when: "Mai 2023 – Jan 2024",
        note: "Orientei estudantes brasileiros do ensino médio no processo de candidatura a universidades americanas.",
      },
    ],
  },

  projects: [
    {
      n: "01",
      title: "Atlas",
      status: "in-progress",
      repo: "https://github.com/moizeshenriques/atlas-pwa",
      live: "https://atlas-trips.vercel.app",
      kicker: "Produto — PWA de Viagens",
      stack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Anthropic API"],
      blurb:
        "Um PWA de planejamento de viagens, mobile-first e instalável, construído em torno do Traveler DNA — um perfil vivo de ritmo, interesses e estilo de orçamento que personaliza a geração de roteiros por IA, sugestões baseadas em localização e recapitulações de viagem.",
      detail:
        "Construí a partir de um design handoff de alta fidelidade como um codebase real, mock-first: chamadas server-side à Anthropic alimentam roteiros \"Fill with AI\" e o chat \"Atlas Nearby\", com auth/Postgres do Supabase e fotos do Unsplash entrando por trás de fallbacks graciosos. Destaques incluem um radar de interesses de 8 eixos animado, um divisor de despesas estilo Splitwise, status de viagem derivado e suporte offline completo via service worker.",
      metric: "",
      year: "2026",
    },
    {
      n: "02",
      title: "Site Pessoal",
      status: "in-progress",
      repo: "https://github.com/moizeshenriques/personal-website",
      live: "https://moizeshenriques.vercel.app",
      kicker: "Design — Portfólio",
      stack: ["React", "TypeScript", "Vite", "i18n"],
      blurb:
        "O site que você está lendo agora — um portfólio pessoal bilíngue (EN/PT) com um overlay de terminal controlado por teclado, construído a partir de um design handoff.",
      detail:
        "Construí em React + TypeScript sobre Vite com uma camada de i18n feita à mão (inglês/português com idioma persistido), um overlay de terminal acionado por \"~\" para navegação e uma única fonte de dados tipada alimentando todas as páginas. Hospedado na Vercel.",
      metric: "",
      year: "2026",
    },
    {
      n: "03",
      title: "filecopy",
      status: "completed",
      repo: "",
      kicker: "Redes — Protocolo Customizado",
      stack: ["C++", "Sockets", "Linux"],
      blurb:
        "Sistema de transferência de diretórios cliente-servidor construído do zero sobre UDP, com um protocolo baseado em pacotes que projetei para lidar com perda e recuperação em redes adversas.",
      detail:
        "Escrevi um protocolo de janela deslizante que mantém 95% de utilização de banda em links de alta latência, com recuperação completa de erros em perda de pacotes e falhas de conexão. O framing, a lógica de retransmissão e o handshake de fim de transferência são todos customizados — sem bibliotecas de rede além de raw sockets.",
      metric: "",
      year: "2025",
    },
    {
      n: "04",
      title: "RPC Framework",
      status: "completed",
      repo: "",
      kicker: "Compiladores — IDL → C++",
      stack: ["Python", "C++", "Compiler Design"],
      blurb:
        "Uma infraestrutura RPC que transforma uma Linguagem de Definição de Interface customizada em código C++ de proxy e stub gerado automaticamente, tornando a escrita de apps distribuídos tão simples quanto chamadas locais.",
      detail:
        "Construí o parser de IDL e o gerador de código que emite marshalling e unmarshalling type-safe para estruturas de dados aninhadas complexas. Equipes internas relataram uma redução de ~40% no tempo de prototipação de apps distribuídos.",
      metric: "",
      year: "2025",
    },
    {
      n: "05",
      title: "Universal Machine",
      status: "completed",
      repo: "",
      kicker: "Arquitetura — VM de 32 bits",
      stack: ["C", "x86-64", "qcachegrind"],
      blurb:
        "Uma máquina virtual de 32 bits Turing-completa em C — memória segmentada, execução baseada em registradores, ISA de 14 instruções — otimizada lendo o assembly para o qual compila.",
      detail:
        "Perfilei com qcachegrind, analisei o x86-64 gerado e remodulei padrões de acesso à memória para reutilizar segmentos em cache e minimizar operações custosas. Verifiquei os ganhos executando binários com mais de 1.000.000.000 de instruções. Também implementei um emulador da calculadora HP15-C para demonstrar a versatilidade da plataforma.",
      metric: "",
      year: "2024",
    },
    {
      n: "06",
      title: "PPMDiff",
      status: "completed",
      repo: "",
      kicker: "Ferramentas — Diff de imagens",
      stack: ["C", "Unix", "Image Processing"],
      blurb:
        "Uma ferramenta Unix no estilo diff para imagens PPM que calcula deltas em nível de pixel para testes de compressão — projetada para ser rápida em arquivos bitmap grandes.",
      detail:
        "Implementei algoritmos de comparação eficientes e um formato de relatório limpo que imita a experiência do git diff. Usada como parte de um pipeline de testes de compressão.",
      metric: "",
      year: "2023",
    },
  ],

  skills: {
    Linguagens: ["C", "C++", "C#", "Java", "Python", "JavaScript", "TypeScript"],
    "Frameworks & Ferramentas": [
      "React",
      "React Native",
      "Angular",
      "Node.js",
      "ASP.NET Core",
      "Git",
    ],
    "Dados & Marcação": ["SQL", "MongoDB", "HTML / CSS", "LaTeX"],
  },

  spokenLanguages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Proficiência plena" },
    { name: "Espanhol", level: "Limitado profissional" },
    { name: "Italiano", level: "Elementar" },
  ],

  awards: [
    {
      title: "James Schmolze Award for Excellence in Computer Science",
      org: "Tufts University",
      year: "2026",
      body: "Selecionado pelo corpo docente de CS por demonstrar excelência em ciência da computação e enriquecer a comunidade CS da Tufts.",
    },
    {
      title: "Garcia Family Foundation Scholar",
      org: "Tufts University",
      year: "2022 – 2026",
      body: "Bolsa plurianual que reconhece promessa acadêmica e contribuição à comunidade Tufts.",
    },
    {
      title: "Opportunity Funds Awardee",
      org: "Institute of International Education / U.S. Department of State",
      year: "2021 – 2022",
      body: "Financiamento concedido a estudantes de alto potencial de origens sub-representadas que buscam estudar nos Estados Unidos.",
    },
    {
      title: "ACE++ Scholar",
      org: "Tufts University",
      year: "2023",
      body: "Selecionado como um dos 15 estudantes para um programa intensivo de verão de CS com foco em programação de sistemas e projetos colaborativos.",
    },
    {
      title: "Bolsista FAPERN",
      org: "Fundação de Apoio à Pesquisa do Rio Grande do Norte",
      year: "2019 – 2021",
      body: "Bolsa da fundação estadual de pesquisa apoiando pesquisa de graduação no Rio Grande do Norte, Brasil.",
    },
  ],

  coursework: [
    "Sistemas Distribuídos",
    "Programação Web",
    "Algoritmos",
    "Estruturas de Dados",
    "Estrutura de Máquina & Programação em Assembly",
    "Design de Interfaces Computacionais",
    "Linguagens de Programação",
    "Programação Orientada a Objetos com GUI",
  ],

  education: [
    {
      school: "Tufts University, School of Engineering",
      where: "Medford, MA",
      degree: "B.S. Ciência da Computação",
      when: "Ago 2022 – Mai 2026",
      detail: "GPA 3.65 · Lista do Decano, todos os semestres.",
    },
    {
      school: "IFRN — Instituto Federal do Rio Grande do Norte",
      where: "Pau dos Ferros, Brasil",
      degree: "Técnico em Informática (integrado ao ensino médio)",
      when: "Fev 2018 – Jan 2022",
      detail:
        "Programa técnico integrado de quatro anos; bolsista FAPERN.",
    },
    {
      school: "LALA — Latin American Leadership Academy",
      where: "Virtual",
      degree: "VCamp 7 — Liderança & Inovação",
      when: "Jul – Ago 2021",
      detail:
        "Bootcamp virtual seletivo para líderes estudantis emergentes da América Latina.",
    },
  ],

  blog: [
    {
      title: "SVG vs HTML5 Canvas",
      kind: "Ensaio — Gráficos & arquitetura da web",
      year: "2025",
      blurb:
        "Um artigo sobre por que a web precisa de SVG e Canvas — analisado pela Regra do Menor Poder, arquiteturas de documento versus aplicação e a preferência da web por evolutibilidade e compatibilidade futura.",
      tags: ["HTML", "Escrita técnica", "Arquitetura web"],
      href: "/blog/svg-vs-canvas/index.html",
    },
    {
      title: "Summer of Sound",
      kind: "Web — HTML/CSS feito à mão",
      year: "2025",
      blurb:
        "Uma página escrita à mão com folhas de estilo Clássica/Moderna alternáveis, uma galeria com links do Spotify e uma playlist incorporada — uma carta de amor a um verão de jazz, blues e indie.",
      tags: ["HTML", "CSS", "Folhas de estilo alternativas"],
      href: "/blog/summer-of-sound/index.html",
    },
  ],
};

const pt: Locale = {
  data: ptData,
  ui: {
    nav: {
      home: "início",
      experience: "experiência",
      projects: "projetos",
      termLabel: "term",
      termAriaLabel: "Abrir terminal (pressione ~ para alternar)",
      langToggleAriaLabel: "Trocar idioma",
    },
    home: {
      lead1Before: "Sou ",
      lead1After:
        ", formado em Ciência da Computação pela Tufts. Trabalho em problemas de sistemas (protocolos, compiladores, máquinas virtuais) e me importo com a interface entre pessoas e o software por baixo.",
      lead2:
        "Sou de Alexandria, no Nordeste brasileiro. Combino Ciência da Computação com design de Fatores Humanos e me interesso por trabalho interdisciplinar (entre engenharia, design, pesquisa e impacto social).",
      openToWork: "Aberto a oportunidades",
      kv: {
        email: "e-mail",
        github: "github",
        linkedin: "linkedin",
        resume: "currículo",
      },
      educationHeading: "formação",
      courseworkLabel: "disciplinas relevantes",
      honorsHeading: "honras & prêmios",
      blogHeading: "blog",
      blogEmpty:
        "Notas sobre sistemas, design e as coisas que eu construo — em breve.",
    },
    experience: {
      relevantHeading: "experiência relevante em engenharia",
      otherHeading: "outras experiências",
      skillsHeading: "habilidades",
    },
    projects: {
      statusLabels: {
        completed: "concluído",
        "in-progress": "em andamento",
        planned: "planejado",
      },
    },
    footer: {
      termHint: "pressione ~ para o terminal",
    },
  },
};

export default pt;
