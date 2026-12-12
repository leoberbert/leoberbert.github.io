// Única fonte de conteúdo (PT/EN). Tudo extraído do LinkedIn/GitHub públicos. Sem métricas inventadas.
export const SITE = {
  url: "https://leoberbert.github.io",
  name: "Leonardo Berbert",
  email: "leo4berbert@gmail.com",
  linkedin: "https://www.linkedin.com/in/leoberbert/",
  github: "https://github.com/leoberbert",
  ghUser: "leoberbert",
  cv: { pt: "/resume/leonardo-berbert-cv-pt.pdf", en: "/resume/leonardo-berbert-cv-en.pdf" },
};

export const UI = {
  pt: {
    lang: "pt-BR", htmlLang: "pt-BR", other: "en", otherLabel: "EN",
    title: "Leonardo Berbert — Software Engineer, SRE & Platform Engineer",
    desc: "Engenheiro de Software e SRE com mais de 15 anos em sistemas distribuídos. Hoje desenvolve microserviços em Java (Maven, Spring) na AWS e na Azure. Criador de Zash Terminal, Ashy Terminal, Yetty e Niriun.",
    skip: "Ir para o conteúdo", nav: { about: "Sobre", exp: "Experiência", proj: "Projetos", stack: "Stack", oss: "Open Source", pubs: "Publicações", contact: "Contato" },
    theme: "Alternar tema", langSwitch: "Switch to English", menu: "Menu",
    heroKicker: "Software Engineer III · Java · SRE · Platform Engineer",
    heroH1a: "Engineering reliable systems.", heroH1b: "Building meaningful solutions.",
    heroP: "Engenheiro de Software e Site Reliability Engineer: microserviços em Java, sistemas distribuídos, observabilidade, automação e nuvem (AWS, Azure, GCP e OCI) para construir soluções confiáveis e escaláveis.",
    heroPill: "Santo André, SP · Brasil",
    cvBtn: "Currículo", cvLabel: "Baixar currículo em PDF",
    heroFacts: [["15+", "anos em telecom e banco"], ["24x7", "operação de alta disponibilidade"], ["8", "produtos em destaque"]],
    topoCap: "Ilustração: gateway → plataforma → mensageria → observabilidade",
    sections: {
      about: ["01 / Sobre", "Operação crítica de dia. Ferramentas open source no resto do tempo."],
      exp: ["02 / Experiência", "Mais de 15 anos em ambientes de alta disponibilidade."],
      proj: ["03 / Projetos", "Produtos, não só repositórios."],
      stack: ["04 / Stack", "Por domínio de conhecimento."],
      oss: ["05 / Open Source", "Código aberto, em público."],
      pubs: ["06 / Publicações", "Escrita técnica e reconhecimento."],
      contact: ["07 / Contato", "Vamos construir algo confiável."],
    },
    about: [
      "Atuo em Engenharia de Software, SRE, Platform Engineering e Observabilidade, com foco em confiabilidade, escalabilidade e evolução de plataformas críticas.",
      "Passei mais de 15 anos no ecossistema da TIM Brasil, em operações 24x7, arquiteturas de microserviços, Kubernetes, OpenShift, API Gateways e mensageria distribuída. Participei da modernização da plataforma FASTDATA, incluindo a migração de cargas do GemFire para o Google Cloud Bigtable.",
      "Hoje sou Software Engineer III no Bradesco, no projeto Bradescard México, como engenheiro de software e desenvolvedor Java: construo microserviços com Maven e Spring e trabalho com serviços na AWS e na Azure. Fora do expediente, transformo necessidades reais da minha rotina em ferramentas open source — de terminais SSH a apps para streaming.",
    ],
    values: [
      ["Confiabilidade", "Observabilidade e detecção proativa de incidentes antes de o usuário perceber o problema."],
      ["Automação", "Se uma tarefa se repete, vira ferramenta: Python, Shell, Go e Rust para ganhar eficiência e reduzir erro humano."],
      ["Produto", "Projetos nascem de uma dor real, ganham documentação e releases, e são abertos à comunidade."],
    ],
    aboutQuote: "A tecnologia deve ir além da sustentação de sistemas: deve gerar valor, simplificar processos e contribuir para a evolução dos negócios.",
    expLabels: { challenge: "Desafio", impact: "Contribuição", tech: "Tecnologias", earlier: "Trajetória anterior", earlierHint: "Experiências anteriores a 2018" },
    projLabels: { problem: "Problema", features: "Funcionalidades", stack: "Tecnologias", repo: "Repositório", site: "Site oficial", release: "Última versão", more: "Outros projetos e ferramentas", license: "Licença", viewShot: "Ver captura", shotOf: "Captura de tela de" },
    stackNote: "Ícones oficiais via Simple Icons (CC0). Listadas apenas tecnologias que uso ou usei em produção ou em projetos.",
    oss: {
      intro: "Dados ao vivo da API pública do GitHub, com cache de 1 hora. Se a API estiver indisponível, mostro o último instantâneo.",
      repos: "Repositórios públicos", followers: "Seguidores", top: "Repositórios em destaque", recent: "Atividade recente", contrib: "Contribuições em outros projetos",
      updated: "Atualizado", snapshot: "Instantâneo de", live: "ao vivo", stale: "cache (API indisponível)", stars: "estrelas", release: "release", noActivity: "Sem atividade pública recente.",
      contribItems: [
        ["big-comm/ashyterm", "Pull requests de funcionalidades: painel de atividade, histórico de conexões, monitor de servidor, temas.", "https://github.com/big-comm/ashyterm/pulls?q=author%3Aleoberbert"],
        ["noctalia-dev/noctalia#5321", "Relato de bug de inicialização lenta em máquinas sem Bluetooth (registro do agente BlueZ).", "https://github.com/noctalia-dev/noctalia/issues/5321"],
        ["Eugeny/tabby#11078", "Relato de degradação de desempenho ao carregar mais de 1.100 perfis.", "https://github.com/Eugeny/tabby/issues/11078"],
        ["BigCommunity", "Código, pacotes e automações para distribuições como BigLinux e Manjaro (desde jan/2025).", "https://github.com/big-comm"],
      ],
    },
    pubs: {
      featured: "Em destaque", articles: "Artigos técnicos", all: "Ver todas no LinkedIn",
      pressTitle: "Ashy Terminal: SSH, SFTP and a File Manager in One Terminal",
      pressBody: "Matéria do It's FOSS, portal internacional de Linux e Open Source, sobre o Ashyterm, projeto que idealizei e iniciei junto à comunidade BigLinux.",
      press2: "Ashy Terminal review: what its SSH and file features offer Linux users", press2Src: "NeoTeo",
      credit: "O Ashyterm segue mantido pela BigCommunity. O desenvolvimento contou com Tales A. Mendonça e, especialmente, Bruno Gonçalves, responsável por grande parte do código e do gerenciador de arquivos.",
      read: "Ler matéria",
      other: "Certificações e cursos",
    },
    contact: { p: "Aberto a conversas sobre SRE, Platform Engineering, observabilidade e projetos open source.", email: "E-mail", cv: "Baixar currículo (PDF)", ln: "LinkedIn", gh: "GitHub" },
    footer: "Feito com HTML, CSS e JavaScript mínimo. Sem rastreadores.",
    updatedAt: "Dados do GitHub atualizados em",
    lastBuild: "Site gerado em",
  },
  en: {
    lang: "en", htmlLang: "en", other: "pt", otherLabel: "PT",
    title: "Leonardo Berbert — Software Engineer, SRE & Platform Engineer",
    desc: "Software Engineer and SRE with 15+ years in distributed systems. Today building Java microservices (Maven, Spring) on AWS and Azure. Creator of Zash Terminal, Ashy Terminal, Yetty and Niriun.",
    skip: "Skip to content", nav: { about: "About", exp: "Experience", proj: "Projects", stack: "Stack", oss: "Open Source", pubs: "Publications", contact: "Contact" },
    theme: "Toggle theme", langSwitch: "Mudar para português", menu: "Menu",
    heroKicker: "Software Engineer III · Java · SRE · Platform Engineer",
    heroH1a: "Engineering reliable systems.", heroH1b: "Building meaningful solutions.",
    heroP: "Software Engineer and Site Reliability Engineer: Java microservices, distributed systems, observability, automation and cloud (AWS, Azure, GCP and OCI) to build reliable, scalable solutions.",
    heroPill: "Santo André, SP · Brazil",
    cvBtn: "Résumé", cvLabel: "Download résumé as PDF",
    heroFacts: [["15+", "years in telecom and banking"], ["24x7", "high-availability operations"], ["8", "featured products"]],
    topoCap: "Illustration: gateway → platform → messaging → observability",
    sections: {
      about: ["01 / About", "Mission-critical work by day. Open source tools the rest of the time."],
      exp: ["02 / Experience", "15+ years in high-availability environments."],
      proj: ["03 / Projects", "Products, not just repositories."],
      stack: ["04 / Stack", "By knowledge domain."],
      oss: ["05 / Open Source", "Open source, in public."],
      pubs: ["06 / Publications", "Technical writing and recognition."],
      contact: ["07 / Contact", "Let’s build something reliable."],
    },
    about: [
      "I work across Software Engineering, SRE, Platform Engineering and Observability, focused on the reliability, scalability and evolution of critical platforms.",
      "I spent more than 15 years in the TIM Brasil ecosystem, running 24x7 operations, microservice architectures, Kubernetes, OpenShift, API gateways and distributed messaging. I took part in the modernization of the FASTDATA platform, including moving workloads from GemFire to Google Cloud Bigtable.",
      "Today I am a Software Engineer III at Bradesco, on the Bradescard Mexico project, working as a software engineer and Java developer: I build microservices with Maven and Spring and work with AWS and Azure services. Outside work, I turn real problems from my daily routine into open source tools — from SSH terminals to streaming apps.",
    ],
    values: [
      ["Reliability", "Observability and proactive incident detection, before users notice the problem."],
      ["Automation", "If a task repeats, it becomes a tool: Python, Shell, Go and Rust to gain efficiency and cut human error."],
      ["Product thinking", "Projects start from a real pain, get documentation and releases, and are opened to the community."],
    ],
    aboutQuote: "Technology should go beyond keeping systems running: it should create value, simplify processes and help the business evolve.",
    expLabels: { challenge: "Challenge", impact: "Contribution", tech: "Technologies", earlier: "Earlier career", earlierHint: "Roles before 2018" },
    projLabels: { problem: "Problem", features: "Features", stack: "Tech", repo: "Repository", site: "Official site", release: "Latest release", more: "More projects and tools", license: "License", viewShot: "View screenshot", shotOf: "Screenshot of" },
    stackNote: "Official icons via Simple Icons (CC0). Only technologies I use or have used in production or in projects.",
    oss: {
      intro: "Live data from the public GitHub API, cached for 1 hour. If the API is unavailable, the last snapshot is shown.",
      repos: "Public repositories", followers: "Followers", top: "Featured repositories", recent: "Recent activity", contrib: "Contributions to other projects",
      updated: "Updated", snapshot: "Snapshot from", live: "live", stale: "cached (API unavailable)", stars: "stars", release: "release", noActivity: "No recent public activity.",
      contribItems: [
        ["big-comm/ashyterm", "Feature pull requests: activity rail, connection history, server monitor, themes.", "https://github.com/big-comm/ashyterm/pulls?q=author%3Aleoberbert"],
        ["noctalia-dev/noctalia#5321", "Bug report: slow startup on machines without Bluetooth (BlueZ agent registration).", "https://github.com/noctalia-dev/noctalia/issues/5321"],
        ["Eugeny/tabby#11078", "Bug report: performance degradation when loading 1,100+ profiles.", "https://github.com/Eugeny/tabby/issues/11078"],
        ["BigCommunity", "Code, packages and automation for distributions such as BigLinux and Manjaro (since Jan 2025).", "https://github.com/big-comm"],
      ],
    },
    pubs: {
      featured: "Featured", articles: "Technical articles", all: "See all on LinkedIn",
      pressTitle: "Ashy Terminal: SSH, SFTP and a File Manager in One Terminal",
      pressBody: "Feature by It's FOSS, an international Linux and Open Source outlet, on Ashyterm — a project I conceived and started together with the BigLinux community.",
      press2: "Ashy Terminal review: what its SSH and file features offer Linux users", press2Src: "NeoTeo",
      credit: "Ashyterm continues to be maintained by BigCommunity. Development included Tales A. Mendonça and, especially, Bruno Gonçalves, who wrote much of the code and the file manager.",
      read: "Read article",
      other: "Certifications and courses",
    },
    contact: { p: "Open to conversations about SRE, Platform Engineering, observability and open source projects.", email: "Email", cv: "Download résumé (PDF)", ln: "LinkedIn", gh: "GitHub" },
    footer: "Built with HTML, CSS and minimal JavaScript. No trackers.",
    updatedAt: "GitHub data updated",
    lastBuild: "Site built",
  },
};

// Experiência — impacto em primeiro lugar. Só o que consta no perfil público.
export const EXP = [
  {
    co: "Bradesco", role: { pt: "Software Engineer III", en: "Software Engineer III" }, per: { pt: "ago 2026 — atual", en: "Aug 2026 — present" }, loc: { pt: "Osasco, SP · Híbrido", en: "Osasco, SP · Hybrid" },
    challenge: { pt: "Desenvolver microserviços para o projeto Bradescard México, em ambiente bancário, com confiabilidade e escalabilidade.", en: "Build microservices for the Bradescard Mexico project, in a banking environment, with reliability and scalability." },
    impact: {
      pt: ["Engenharia de software e desenvolvimento Java de microserviços com Maven e Spring.", "Uso de serviços em nuvem na AWS e na Azure.", "Aplico a base de SRE e observabilidade adquirida na TIM à construção de serviços confiáveis e escaláveis."],
      en: ["Software engineering and Java development of microservices with Maven and Spring.", "Working with cloud services on AWS and Azure.", "Applying the SRE and observability foundation built at TIM to the design of reliable, scalable services."],
    },
    tech: ["Java", "Maven", "Spring", "Microserviços", "AWS", "Azure"], open: true,
  },
  {
    co: "TIM Brasil", role: { pt: "Especialista Sênior em TI", en: "Senior IT Specialist" }, per: { pt: "mar 2022 — ago 2026", en: "Mar 2022 — Aug 2026" }, loc: { pt: "Remoto", en: "Remote" },
    challenge: { pt: "Garantir o funcionamento contínuo (24x7) de aplicações de alta disponibilidade, minimizando inatividade e mantendo SLAs.", en: "Keep high-availability applications running 24x7, minimizing downtime and meeting SLAs." },
    impact: {
      pt: ["Projetei e implementei uma stack de monitoramento abrangente (Grafana, ELK, Prometheus, InfluxDB, Telegraf) integrada ao NetCool e ao Telegram, com visibilidade em tempo real de anomalias.", "Criei ferramentas em Python e Shell para automatizar tarefas repetitivas e reduzir erro humano.", "Liderei a equipe de Management Services, garantindo atendimento de chamados e cumprimento de SLAs.", "Administrei aplicações em OpenShift e Kubernetes em AKS, GKE e OKE, e configurei o Kong API Gateway para roteamento, segurança e gestão de APIs.", "Participei da modernização da plataforma FASTDATA, incluindo migração de GemFire para Google Cloud Bigtable."],
      en: ["Designed and implemented a comprehensive monitoring stack (Grafana, ELK, Prometheus, InfluxDB, Telegraf) integrated with NetCool and Telegram, giving real-time visibility into anomalies.", "Built Python and Shell tools to automate repetitive tasks and reduce human error.", "Led the Management Services team, ensuring ticket handling and SLA compliance.", "Administered applications on OpenShift and Kubernetes across AKS, GKE and OKE, and configured Kong API Gateway for routing, security and API management.", "Took part in the FASTDATA platform modernization, including the move from GemFire to Google Cloud Bigtable."],
    },
    tech: ["OpenShift", "Kubernetes", "Prometheus", "Grafana", "ELK", "InfluxDB", "Kong", "Python", "Shell", "GCP", "Azure", "OCI", "Redis", "MongoDB"], open: true,
  },
  {
    co: "TIM Brasil", role: { pt: "Especialista em TI", en: "IT Specialist" }, per: { pt: "ago 2020 — mar 2022", en: "Aug 2020 — Mar 2022" }, loc: { pt: "São Paulo", en: "São Paulo" },
    challenge: { pt: "Arquitetar e administrar microserviços e o API Gateway da companhia, com ambiente produtivo disponível 24x7.", en: "Architect and run microservices and the company API Gateway, with production available 24x7." },
    impact: {
      pt: ["Propus melhorias no ambiente produtivo com base nas métricas da stack de monitoramento.", "Automatizei deploys, diminuindo ações manuais e risco de erro.", "Implementei instrumentação e dashboards com AppDynamics e atuei na equipe DevOps na arquitetura de serviços em cloud."],
      en: ["Proposed production improvements based on metrics from the monitoring stack.", "Automated deployments, cutting manual steps and error risk.", "Implemented instrumentation and dashboards with AppDynamics and worked on the DevOps team architecting cloud services."],
    },
    tech: ["Python", "Rundeck", "Jenkins", "Docker", "OpenShift", "Kafka", "RabbitMQ", "Graylog", "WSO2", "AppDynamics"], open: false,
  },
  {
    co: "Inmetrics", role: { pt: "Líder Técnico · Analista de Desempenho Sênior", en: "Technical Lead · Senior Performance Analyst" }, per: { pt: "jun 2018 — ago 2020", en: "Jun 2018 — Aug 2020" }, loc: { pt: "São Paulo", en: "São Paulo" },
    challenge: { pt: "Dar visibilidade end-to-end do negócio em sistemas críticos de telecom (aplicativo Meu TIM, site e Captive Portal).", en: "Provide end-to-end business visibility for critical telecom systems (the Meu TIM app, website and Captive Portal)." },
    impact: {
      pt: ["Implementei indicadores com Elasticsearch, Logstash, Kibana e Grafana para acompanhamento do negócio de ponta a ponta.", "Criei dashboards e scripts em Perl, Python, AWK e Shell para identificar não conformidades mais rápido.", "Defini estratégias de monitoramento e observabilidade e avaliei a viabilidade de novas tecnologias.", "Apliquei infraestrutura como código e práticas DevOps (CI/CD) com Terraform, Ansible e Docker."],
      en: ["Implemented indicators with Elasticsearch, Logstash, Kibana and Grafana for end-to-end business tracking.", "Built dashboards and scripts in Perl, Python, AWK and Shell to spot non-conformities faster.", "Defined monitoring and observability strategy and assessed new technologies.", "Applied infrastructure as code and DevOps (CI/CD) practices with Terraform, Ansible and Docker."],
    },
    tech: ["ELK", "Grafana", "Rundeck", "Jenkins", "Terraform", "Ansible", "Docker", "Python", "Perl"], open: false,
  },
];

export const EARLIER = [
  { co: "Engineering do Brasil", role: { pt: "Analista de Projetos Sênior", en: "Senior Project Analyst" }, per: "2016 — 2018", note: { pt: "Projetos integrados de Billing, middleware (JBoss, WebLogic) e BPM/SOA para a TIM.", en: "Integrated Billing projects, middleware (JBoss, WebLogic) and BPM/SOA for TIM." } },
  { co: "Citel Group BR", role: { pt: "Analista de Projetos Sênior", en: "Senior Project Analyst" }, per: "2014 — 2016", note: { pt: "Projetos de telecom para a área de pré-pago.", en: "Telecom projects for the prepaid area." } },
  { co: "Telefônica Brasil", role: { pt: "Analista de Sistemas", en: "Systems Analyst" }, per: "2013 — 2014", note: { pt: "Automação com Perl, Shell, AWK e PL/SQL; otimização de jobs com Control-M.", en: "Automation with Perl, Shell, AWK and PL/SQL; job optimization with Control-M." } },
  { co: "Orga Systems", role: { pt: "Consultor II", en: "Consultant II" }, per: "2009 — 2013", note: { pt: "Billing pré-pago da TIM; produção na Argentina e no Chile.", en: "TIM prepaid billing; production in Argentina and Chile." } },
  { co: "Sicoob Coopemata · Microlins · Multisom", role: { pt: "Suporte, redes e instrutoria", en: "Support, networking and teaching" }, per: "2006 — 2008", note: { pt: "Servidores Linux, BSD e Windows, roteadores Cisco, e aulas de manutenção de computadores e redes.", en: "Linux, BSD and Windows servers, Cisco routers, and teaching computer and network maintenance." } },
];

export const EDU = {
  pt: [["Estácio", "MBA, Engenharia de Software", "2017 – 2019"], ["Universidade do Grande ABC", "Análise e Desenvolvimento de Sistemas", "2010 – 2012"]],
  en: [["Estácio", "MBA, Software Engineering", "2017 – 2019"], ["Universidade do Grande ABC", "Systems Analysis and Development", "2010 – 2012"]],
};

// Projetos em destaque (catálogo)
export const PROJECTS = [
  {
    id: "zashterminal", name: "Zash Terminal", repo: "leoberbert/zashterminal", icon: "zash.svg", lic: "GPL-3.0",
    tag: { pt: "Terminal · Linux", en: "Terminal · Linux" }, shots: ["zash-1", "zash-2"],
    tagline: { pt: "Terminal moderno em GTK4 com sessões, arquivos e monitoramento.", en: "A modern GTK4 terminal with sessions, files and monitoring." },
    problem: { pt: "Administradores de servidores alternam entre terminal, gerenciador de sessões, cliente SFTP e painéis de monitoramento.", en: "Server admins juggle a terminal, a session manager, an SFTP client and monitoring panels." },
    features: { pt: ["Sessões locais, SSH e SFTP organizadas em pastas, com histórico", "Painel de monitoramento de CPU, memória, discos e rede, local ou via SSH", "Paleta de comandos, painéis divididos, busca em todas as abas e broadcast", "Gerenciador de arquivos local e remoto", "Importa SecureCRT, PuTTY, mRemoteNG e OpenSSH", "Assistente de IA opcional"], en: ["Local, SSH and SFTP sessions in folders, with history", "CPU, memory, disk and network monitor, local or over SSH", "Command palette, split panes, search across tabs and broadcast", "Local and remote file manager", "Imports SecureCRT, PuTTY, mRemoteNG and OpenSSH", "Optional AI assistant"] },
    tech: ["Python", "GTK4", "libadwaita", "VTE"],
    hero: true,
  },
  {
    id: "ashyterm", name: "Ashy Terminal", repo: "big-comm/ashyterm", icon: "ashy.svg", lic: "MIT",
    tag: { pt: "Terminal · Linux", en: "Terminal · Linux" }, shots: ["ashy-1", "ashy-2"],
    tagline: { pt: "SSH, SFTP e gerenciador de arquivos em um só terminal. Terminal padrão do BigLinux e do BigCommunity.", en: "SSH, SFTP and a file manager in one terminal. Default terminal on BigLinux and BigCommunity." },
    problem: { pt: "Faltava no Linux uma alternativa nativa, gratuita e open source ao SecureCRT e ao MobaXterm para administrar servidores.", en: "Linux lacked a native, free, open source alternative to SecureCRT and MobaXterm for server administration." },
    features: { pt: ["Gerenciador de sessões SSH com ControlMaster, ProxyJump e importação do ~/.ssh/config", "Realce de saída com mais de 50 conjuntos de regras por comando", "Painéis divididos, grupos de abas e broadcast de entrada", "Gerenciador de arquivos integrado com edição remota e transferência por arrastar e soltar"], en: ["SSH session manager with ControlMaster, ProxyJump and ~/.ssh/config import", "Output highlighting with 50+ per-command rule sets", "Split panes, tab groups and input broadcasting", "Integrated file manager with remote editing and drag-and-drop transfers"] },
    tech: ["Python", "GTK4", "libadwaita", "Flatpak"],
    press: "https://itsfoss.com/ashy-terminal", pressLabel: { pt: "Matéria no It's FOSS", en: "Featured on It's FOSS" },
    note: { pt: "Idealizado e iniciado por mim; hoje mantido pela BigCommunity.", en: "Conceived and started by me; now maintained by BigCommunity." },
  },
  {
    id: "yetty", name: "Yetty", repo: "leoberbert/Yetty", icon: "yetty.svg", lic: "MIT",
    tag: { pt: "Terminal · Windows e Linux", en: "Terminal · Windows & Linux" }, shots: ["yetty-1", "yetty-2"],
    tagline: { pt: "Alternativa livre ao SecureCRT, em Rust, sem instalador, sem conta e sem coleta de dados.", en: "A free SecureCRT alternative in Rust — no installer, no account, no data collection." },
    problem: { pt: "Clientes de terminal com sessões em pastas, abas e transferência de arquivos são pagos ou presos a um sistema.", en: "Terminal clients with folder sessions, tabs and file transfer are paid or tied to one OS." },
    features: { pt: ["SSH, SFTP, Telnet, serial, RDP e shell local", "Sessões salvas em pastas, com senhas cifradas", "Abas e painéis, com comandos enviados a vários servidores", "Zmodem, Kermit, Xmodem e TFTP embutido", "Scripts, gravação de teclas e mapa de teclas personalizável"], en: ["SSH, SFTP, Telnet, serial, RDP and local shell", "Sessions saved in folders, with encrypted passwords", "Tabs and panes, sending commands to many servers", "Built-in Zmodem, Kermit, Xmodem and TFTP", "Scripting, key recording and a custom key map"] },
    tech: ["Rust", "SSH", "SFTP"],
  },
  {
    id: "zashcrt", name: "ZashCRT", repo: "leoberbert/zashcrt-pub", icon: "zashcrt.svg", site: "https://www.zashcrt.com/", lic: null,
    tag: { pt: "Terminal · Windows", en: "Terminal · Windows" }, shots: ["zashcrt-1"],
    tagline: { pt: "Terminal profissional para Windows, portátil, para quem vem do SecureCRT.", en: "A professional, portable Windows terminal for SecureCRT users." },
    problem: { pt: "Profissionais de infraestrutura em Windows precisam de um cliente SSH portátil que importe suas sessões e automatize logons.", en: "Windows infrastructure professionals need a portable SSH client that imports their sessions and automates logons." },
    features: { pt: ["SSH, SFTP, Telnet, serial e shell local", "Gerenciamento de sessões com importação do SecureCRT", "Automação de logon e suporte a fluxos com Balabit"], en: ["SSH, SFTP, Telnet, serial and local shell", "Session management with SecureCRT import", "Logon automation and Balabit flow support"] },
    tech: ["Windows", "SSH", "SFTP"],
  },
  {
    id: "droidndi", name: "DroidNDI", repo: null, icon: "droidndi.svg", play: "https://play.google.com/store/apps/details?id=com.droidndi.app", site: "https://www.zashcrt.com/droidndi.html", siteLabel: { pt: "Política de privacidade", en: "Privacy policy" }, lic: null,
    tag: { pt: "Android · NDI · OBS Studio", en: "Android · NDI · OBS Studio" }, shots: [],
    tagline: { pt: "App gratuito e sem anúncios que transforma o celular em câmera NDI para o OBS, sem cabos e sem placa de captura.", en: "A free, ad-free app that turns your phone into an NDI camera for OBS — no cables, no capture card." },
    problem: { pt: "Quem transmite ao vivo precisa de uma câmera melhor do que a webcam, mas cabos e placas de captura custam caro e complicam a montagem.", en: "Live streamers need a better camera than a webcam, but cables and capture cards are costly and complicate the setup." },
    features: { pt: ["Envia vídeo e áudio do celular para receptores NDI na rede local, como o OBS", "Sem cabos e sem placa de captura", "Sem conta e sem servidor próprio: as transmissões não são armazenadas", "Gratuito e sem anúncios, hoje tratado como ferramenta de trabalho para quem transmite ao vivo"], en: ["Sends phone video and audio to NDI receivers on the local network, such as OBS", "No cables and no capture card", "No account and no own server: streams are not stored", "Free and ad-free, now treated as a working tool for people who stream live"] },
    tech: ["Kotlin", "Android", "NDI"],
    note: { pt: "Disponível na Google Play. Código-fonte privado.", en: "Available on Google Play. Closed source." },
  },
  {
    id: "niriun", name: "Niriun", repo: null, icon: "niriun.webp", play: "https://play.google.com/store/apps/details?id=com.niriun.app", site: "https://leoberbert.github.io/Niriun/PRIVACY", siteLabel: { pt: "Política de privacidade", en: "Privacy policy" }, lic: null, second: { repo: "leoberbert/nirium-obs-plugin", label: { pt: "Plugin OBS", en: "OBS plugin" } },
    tag: { pt: "Android · OBS Studio", en: "Android · OBS Studio" }, shots: ["niriun-1"], phone: true,
    tagline: { pt: "Transforma o celular em câmera sem fio para o OBS, com tally.", en: "Turns your phone into a wireless OBS camera, with tally." },
    problem: { pt: "Transmitir ao vivo com boa câmera exige cabos, placa de captura ou drivers de câmera virtual.", en: "Live streaming with a good camera takes cables, a capture card or virtual camera drivers." },
    features: { pt: ["Vídeo H.264 ou HEVC até 4K/60 com áudio Opus, por Wi-Fi ou USB", "Tally: borda magenta no ar, âmbar no preview", "Dupla confirmação antes de parar a transmissão ao vivo", "Plugin próprio para OBS Studio no Windows e Linux", "Sem anúncios e sem coleta de dados"], en: ["H.264 or HEVC video up to 4K/60 with Opus audio, over Wi-Fi or USB", "Tally: magenta border on air, amber on preview", "Double confirmation before stopping a live stream", "Own OBS Studio plugin for Windows and Linux", "No ads and no data collection"] },
    tech: ["Kotlin", "Jetpack Compose", "C++", "OBS Studio"],
    note: { pt: "Disponível na Google Play. Código-fonte do app privado; o plugin para OBS é aberto.", en: "Available on Google Play. App source is private; the OBS plugin is open." },
  },
  {
    id: "clipforge", name: "ClipForge", repo: "leoberbert/ClipForge", icon: "clipforge.webp", lic: null,
    tag: { pt: "Vídeo · Linux", en: "Video · Linux" }, shots: ["clip-1"],
    tagline: { pt: "Selecione e exporte trechos de vídeo em MP4, MP3 ou M4A.", en: "Select and export video clips as MP4, MP3 or M4A." },
    problem: { pt: "Extrair só um trecho de um vídeo costuma exigir baixar tudo e editar depois.", en: "Getting just one segment of a video usually means downloading it all and editing afterwards." },
    features: { pt: ["Busca de metadados e miniaturas", "Seleção de intervalo por campos ou controles", "Exportação com progresso, velocidade e ETA, com cancelamento e nova tentativa", "Uso apenas para conteúdo próprio ou autorizado"], en: ["Metadata lookup and thumbnails", "Range selection by fields or sliders", "Export with progress, speed and ETA, with cancel and retry", "For content you own or are authorized to use"] },
    tech: ["Rust", "Iced", "FFmpeg", "yt-dlp"],
  },
  {
    id: "toknix", name: "Toknix", repo: "leoberbert/toknix", icon: "toknix.webp", lic: null,
    tag: { pt: "IA · Linux e Windows", en: "AI · Linux & Windows" }, shots: ["toknix-1"],
    tagline: { pt: "Monitor open source de uso de tokens e cotas de ferramentas de IA.", en: "Open source monitor for AI token and quota usage." },
    problem: { pt: "Quem usa várias ferramentas de IA não vê num só lugar quanto consumiu de cada cota.", en: "People using several AI tools can’t see all their quota usage in one place." },
    features: { pt: ["Janelas de uso do Codex e do Claude Code", "Uso do Cursor, créditos do Kiro, saldo do DeepSeek e gasto na OpenAI", "Painel local em loopback, atualização ao vivo, saída em JSON", "AppImage para Linux e zip para Windows"], en: ["Codex and Claude Code usage windows", "Cursor usage, Kiro credits, DeepSeek balance and OpenAI spend", "Local loopback dashboard, live updates, JSON output", "AppImage for Linux and zip for Windows"] },
    tech: ["Rust", "SSE", "AppImage"],
  },
];

export const MORE = [
  { name: "OBS Toys", repo: "leoberbert/obs-toys", d: { pt: "Instala plugins do OBS Studio no Linux sem extração manual.", en: "Installs OBS Studio plugins on Linux without manual extraction." }, tech: "Python · GTK4" },
  { name: "gocrt-decoder", repo: "leoberbert/gocrt-decoder", d: { pt: "Lê, decifra e exporta sessões do SecureCRT para CSV.", en: "Parses, decrypts and exports SecureCRT sessions to CSV." }, tech: "Go" },
  { name: "pcap-analyzer", repo: "leoberbert/pcap-analyzer", d: { pt: "CLI para análise offline de PCAP, com fluxos TCP/UDP e exportação JSON.", en: "CLI for offline PCAP analysis with TCP/UDP flows and JSON export." }, tech: "Go" },
  { name: "xsyscheck", repo: "leoberbert/xsyscheck", d: { pt: "Triagem operacional de hosts Linux e sosreports: CPU, memória, disco, rede e kernel.", en: "Operational triage for Linux hosts and sosreports: CPU, memory, disk, network and kernel." }, tech: "Shell" },
  { name: "Vozia", repo: "leoberbert/Vozia", d: { pt: "Conversor de texto em áudio com múltiplas vozes e idiomas.", en: "Text-to-speech converter with multiple voices and languages." }, tech: "Python" },
  { name: "oci-arm-freetier", repo: "leoberbert/oci-arm-freetier", d: { pt: "Cria uma máquina ARM gratuita na OCI com Terraform.", en: "Creates a free ARM machine on OCI with Terraform." }, tech: "Terraform" },
];

// [domínio pt, domínio en, [[rótulo, ícone|null]]]
export const STACK = [
  ["Cloud & Infrastructure", "Cloud & Infrastructure", [["GCP", "googlecloud"], ["Azure", "microsoftazure"], ["OCI", "oracle"], ["AWS", "amazonwebservices"], ["Linux", "linux"], ["Arch Linux", "archlinux"], ["NixOS", "nixos"], ["Debian", "debian"], ["Fedora", "fedora"], ["AIX", null], ["Vagrant", "vagrant"]]],
  ["Containers & Orchestration", "Containers & Orchestration", [["Kubernetes", "kubernetes"], ["OpenShift", "redhatopenshift"], ["Docker", "docker"], ["Istio", "istio"], ["Microserviços", null], ["AKS · GKE · OKE", null], ["Flatpak", "flatpak"]]],
  ["Observability & Monitoring", "Observability & Monitoring", [["Prometheus", "prometheus"], ["Grafana", "grafana"], ["Elasticsearch", "elasticsearch"], ["Logstash", "logstash"], ["Kibana", "kibana"], ["InfluxDB", "influxdb"], ["Telegraf", null], ["OpenTelemetry", "opentelemetry"], ["AppDynamics", null], ["Graylog", null], ["NetCool", null]]],
  ["Programming Languages", "Programming Languages", [["Python", "python"], ["Go", "go"], ["Rust", "rust"], ["Kotlin", "kotlin"], ["C++", "cplusplus"], ["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Shell", "gnubash"], ["Perl", "perl"], ["Java", "openjdk"], ["Maven", "apachemaven"], ["Spring", "spring"], ["AWK", null], ["PL/SQL", null]]],
  ["Databases & Messaging", "Databases & Messaging", [["Kafka", "apachekafka"], ["RabbitMQ", "rabbitmq"], ["MongoDB", "mongodb"], ["Redis", "redis"], ["Oracle", "oracle"], ["PostgreSQL", "postgresql"], ["SQLite", "sqlite"], ["GemFire", null], ["Bigtable", "googlecloud"]]],
  ["Automation & CI/CD", "Automation & CI/CD", [["Terraform", "terraform"], ["Ansible", "ansible"], ["Jenkins", "jenkins"], ["GitHub Actions", "githubactions"], ["GitLab", "gitlab"], ["Git", "git"], ["GitOps", null], ["Rundeck", null], ["Control-M", null], ["Kong", "kong"], ["WSO2", null]]],
  ["Desktop, Mobile & Tooling", "Desktop, Mobile & Tooling", [["GTK4", "gtk"], ["libadwaita", "gnome"], ["Iced (Rust)", null], ["Jetpack Compose", "android"], ["OBS Studio", "obsstudio"], ["Neovim", "neovim"], ["tmux", "tmux"], ["Wireshark / PCAP", "wireshark"], ["AppImage", null]]],
  ["Artificial Intelligence & LLMs", "Artificial Intelligence & LLMs", [["Claude / Claude Code", "claude"], ["Gemini CLI", "googlegemini"], ["Codex", null], ["Ollama", "ollama"], ["Anthropic API", "anthropic"], ["Piper TTS · sherpa-onnx", null], ["scikit-learn", null]]],
];

export const ARTICLES = [
  { t: "Rundeck — Um Poderoso Agendador de Tarefas", s: "Viva o Linux", y: "2020", u: "https://www.vivaolinux.com.br/artigo/Rundeck-Um-Poderoso-Agendador-de-Tarefas/" },
  { t: "Instalando Apache, PHP e PostgreSQL no Slackware", s: "Viva o Linux", y: "2007", u: "http://www.vivaolinux.com.br/artigo/Instalando-Apache-PHP-e-PostgreSQL-no-Slackware-12-(compilando)/" },
  { t: "Gerando gráficos sem mistérios no MRTG (Debian)", s: "Viva o Linux", y: "2007", u: "http://www.vivaolinux.com.br/artigo/Gerando-graficos-sem-misterios-no-MRTG-%28Debian%29/" },
  { t: "SuperDNS: solução definitiva para DNS dinâmico", s: "Viva o Linux", y: "2006", u: "http://www.vivaolinux.com.br/artigo/SuperDNS-Solucao-definitiva-para-DNS-dinamico/" },
  { t: "Monitorando as conversas do MSN", s: "Viva o Linux", y: "2006", u: "http://www.vivaolinux.com.br/artigo/Monitorando-as-conversas-do-MSN/" },
  { t: "Solucionando problemas no sistema de arquivos", s: "Viva o Linux", y: "2005", u: "http://www.vivaolinux.com.br/artigo/Solucionando-problemas-no-sistema-de-arquivos/" },
  { t: "Detectando vulnerabilidades com o Nessus", s: "Viva o Linux", y: "2005", u: "http://www.vivaolinux.com.br/artigo/Detectando-vulnerabilidades-com-o-Nessus-1/" },
];

export const CERTS = [
  ["Curso de GitOps", "Full Cycle · 2024"], ["Curso de Terraform", "Full Cycle · 2024"], ["Curso de Ansible", "Full Cycle · 2024"],
  ["Curso de Apache Kafka", "Full Cycle · 2024"], ["Curso de RabbitMQ", "Full Cycle · 2024"], ["Introdução a OpenTelemetry", "Full Cycle · 2024"],
  ["Arquitetura hexagonal · SOLID Express", "Full Cycle · 2024"], ["TIM Agile Advanced", "SETA · 2024"],
];

// Expertise em profundidade. Serviços de nuvem confirmados pelo próprio Leonardo (2026-12-10).
export const CLOUDS = [
  { name: "Google Cloud", icon: "googlecloud", services: ["GKE", "Compute Engine", "Bigtable", "Cloud Storage", "VPC", "Cloud Monitoring", "Pub/Sub", "BigQuery", "Cloud Run", "IAM"] },
  { name: "Microsoft Azure", icon: "microsoftazure", services: ["AKS", "Virtual Machines", "Blob Storage", "Azure Monitor", "Azure DevOps", "Virtual Network", "Container Registry"] },
  { name: "Oracle Cloud (OCI)", icon: "oracle", services: ["OKE", "Compute (ARM)", "Terraform provider", "VCN", "Load Balancer", "IAM"] },
  { name: "AWS", icon: "amazonwebservices", services: ["EC2", "S3", "EKS", "IAM", "VPC", "CloudWatch", "RDS", "Lambda", "Route 53", "ELB", "CloudFormation"] },
];

export const DEPTH = {
  pt: {
    heading: "Em profundidade", cloudTitle: "Nuvem", cloudNote: "Multi-cloud: Kubernetes gerenciado, rede, armazenamento, observabilidade e infraestrutura como código em quatro provedores.",
    java: { title: "Java e microserviços", icon: "openjdk", items: ["Bradesco (Bradescard México): desenvolvimento Java de microserviços com Maven e Spring", "Serviços em nuvem na AWS e na Azure no dia a dia de desenvolvimento", "TIM: arquitetura e administração de microserviços (web API, REST, HTTP/HTTPS) com Java, Spring Boot e Swagger", "Mensageria e dados: Kafka, RabbitMQ, MongoDB e Redis em arquiteturas distribuídas"] },
    rust: { title: "Rust", icon: "rust", items: ["Yetty: cliente de terminal para Windows e Linux com SSH, SFTP, Telnet, serial e RDP", "ClipForge: app desktop com Iced, tarefas assíncronas e processos externos por vetor de argumentos, sem shell", "Toknix: monitor de uso de tokens de IA com servidor HTTP local, atualização por SSE e AppImage", "Distribuição por GitHub Actions: AppImage para Linux e zip para Windows"] },
    linux: { title: "Linux", icon: "linux", items: ["Administração de servidores Linux, FreeBSD e OpenBSD desde 2006; Linux e AIX em produção na TIM", "Apps desktop nativos em GTK4 e libadwaita (Zash Terminal, Ashy Terminal, OBS Toys)", "Empacotamento e distribuição: AUR, Debian/Ubuntu, Fedora, openSUSE, Gentoo, NixOS, Flatpak e AppImage", "BigCommunity: código, pacotes e automações para BigLinux e Manjaro desde jan/2025", "Artigos sobre Slackware, Debian, ext2/fsck, MRTG e Nessus"] },
  },
  en: {
    heading: "In depth", cloudTitle: "Cloud", cloudNote: "Multi-cloud: managed Kubernetes, networking, storage, observability and infrastructure as code across four providers.",
    java: { title: "Java and microservices", icon: "openjdk", items: ["Bradesco (Bradescard Mexico): Java microservice development with Maven and Spring", "Cloud services on AWS and Azure in day-to-day development", "TIM: architecture and operation of microservices (web API, REST, HTTP/HTTPS) with Java, Spring Boot and Swagger", "Messaging and data: Kafka, RabbitMQ, MongoDB and Redis in distributed architectures"] },
    rust: { title: "Rust", icon: "rust", items: ["Yetty: terminal client for Windows and Linux with SSH, SFTP, Telnet, serial and RDP", "ClipForge: desktop app with Iced, async tasks and external processes via argument arrays, no shell", "Toknix: AI token usage monitor with a local HTTP server, SSE updates and AppImage", "Shipped via GitHub Actions: AppImage for Linux and zip for Windows"] },
    linux: { title: "Linux", icon: "linux", items: ["Linux, FreeBSD and OpenBSD server administration since 2006; Linux and AIX in production at TIM", "Native desktop apps on GTK4 and libadwaita (Zash Terminal, Ashy Terminal, OBS Toys)", "Packaging and distribution: AUR, Debian/Ubuntu, Fedora, openSUSE, Gentoo, NixOS, Flatpak and AppImage", "BigCommunity: code, packages and automation for BigLinux and Manjaro since Jan 2025", "Articles on Slackware, Debian, ext2/fsck, MRTG and Nessus"] },
  },
};
