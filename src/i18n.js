import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  pt: {
    translation: {
      header: {
        nav: {
          home: "Início",
          about: "Sobre",
          skills: "Habilidades",
          projects: "Projetos",
          trajectory: "Trajetória",
          certifications: "Certificações"
        },
        contact: "Contato"
      },
      hero: {
        liveRemote: "100% Remoto (Seg–Sex)",
        termPlaceholder: "digite um comando (ex: help, curl /health, stack)...",
        title: "Engenheiro Backend <br/>& Arquitetura de APIs.",
        description: "Desenvolvedor Backend focado em Node.js, Python (FastAPI), TypeScript e modelagem relacional em PostgreSQL. Traduzo regras de negócio críticas em APIs resilientes, filas/DLQ e sistemas escaláveis, combinando rigor de QA, Docker e desenvolvimento assistido por IA — com React como complemento ponta a ponta.",
        btnSolutions: "Ver Soluções",
        btnContact: "Fale Comigo",
        metrics: {
          m1Title: "Backend & APIs",
          m1Desc: "Node.js, Python, TS & PostgreSQL",
          m2Title: "IA & Automação",
          m2Desc: "Pipelines & Agentes LLM",
          m3Title: "QA & Infra",
          m3Desc: "Testes, Docker & Redes"
        },
        terminalTitle: "automacao_de_processos",
        logs: [
          { text: "[INFO] Inicializando servidor backend Node.js...", type: "log-info" },
          { text: "[INFO] Conectando ao banco PostgreSQL... OK", type: "log-info" },
          { text: "[INFO] Validando schema Prisma ORM...", type: "log-info" },
          { text: "[DATA] Executando captura automatizada...", type: "log-warning" },
          { text: "[DATA] Varrendo endpoints da API REST...", type: "log-warning" },
          { text: "[DATA] 14.820 registros validados na fila.", type: "log-warning" },
          { text: "[SUCCESS] Transação SQL concluída com sucesso.", type: "log-success" },
          { text: "[IA] Orquestrando pipeline de extração LLM...", type: "log-ai" },
          { text: "[IA] Estruturando payload JSON validado...", type: "log-ai" },
          { text: "[SUCCESS] Triagem de dados e SLA finalizada.", type: "log-success" },
          { text: "[SEC] Checando políticas RBAC e Firewall...", type: "log-info" },
          { text: "[INFO] Disparando webhooks de integração...", type: "log-info" },
          { text: "[SUCCESS] Resposta 200 OK dos serviços.", type: "log-success" },
          { text: "[INFO] Verificando container Docker...", type: "log-info" },
          { text: "[SUCCESS] Operação concluída sem gargalos.", type: "log-success" },
          { text: "[STATUS] Pipeline ativo. Monitorando...", type: "log-ai" }
        ]
      },
      sobre: {
        subtitle: "Desenvolvedor Backend Júnior | Node.js, Python, TypeScript & PostgreSQL",
        status: "Disponível 100% Remoto (Seg–Sex) • Backend Jr",
        title: "Quem sou eu?",
        p1: "Atuando na interseção entre a engenharia de software backend e a garantia de qualidade. O código mais limpo do mundo perde seu valor se a regra de negócio falhar. É com essa mentalidade que construo APIs e sistemas resilientes do zero com Node.js, Python (FastAPI), TypeScript e PostgreSQL — integrando React quando preciso entregar a solução ponta a ponta.",
        p2: "No meu dia a dia com Qualidade de Software (QA) e suporte, atuo diretamente no mapeamento de falhas, execução de testes e validação de regras de negócio em sistemas ERP complexos. Essa vivência me treinou para antecipar bugs antes que eles cheguem em produção e a ter um olhar extremamente crítico sobre a arquitetura da aplicação.",
        p3: "Minha Stack Principal — Back-end & Dados: Node.js, Python (FastAPI), TypeScript, APIs REST, PostgreSQL & SQL | Infra & Qualidade: Docker, Git/GitHub, Testes Automatizados/Funcionais, QA de ERP e Redes/Firewall | Front-end (Complemento): React & JavaScript."
      },
      habilidades: {
        badge: "STACK & ENGENHARIA",
        title: "O que eu uso para construir.",
        subtitle: "Ferramentas e tecnologias que utilizo no dia a dia para entregar software escalável, performático e em produção.",
        statusPulse: "ESTEIRA CONTÍNUA // LIVE",
        track1Label: "CORE DEV & ENGENHARIA DE SOFTWARE",
        track2Label: "IA, INFRAESTRUTURA, QA & REDES",
        footer: "Aberto a novas linguagens, frameworks e ferramentas conforme a necessidade estratégica de cada projeto."
      },
      pilares: {
        badge: "ARQUITETURA & CRITÉRIO",
        title: "Como eu penso Backend.",
        subtitle: "Princípios de engenharia que aplico em APIs, bancos de dados e integrações críticas.",
        simRunning: "Executando...",
        simReplay: "Simular novamente",
        items: [
          {
            icon: "fas fa-database",
            title: "ACID & Concorrência",
            desc: "Valores monetários sempre em BIGINT (centavos), travamento ordenado (SELECT FOR UPDATE) contra deadlocks e Idempotency-Key contra duplicidade.",
            tags: ["BIGINT", "SELECT FOR UPDATE", "Idempotency-Key"],
            simLabel: "Testar Idempotência",
            simSteps: [
              { text: "POST /transfers [Key: tx_981a] → lock ordenado (id 12, 45)", tone: "info" },
              { text: "201 Created • Débito/Crédito atômico (-R$ 150,00 em BIGINT)", tone: "ok" },
              { text: "RETRY POST /transfers [Key: tx_981a] (duplicado)", tone: "warn" },
              { text: "200 Replayed • Cache idempotente retornado (0 duplicidade)", tone: "ok" }
            ]
          },
          {
            icon: "fas fa-shield-alt",
            title: "Resiliência & Filas",
            desc: "Retenção preventiva de falhas em Dead-Letter Queue (DLQ), webhooks assinados com HMAC-SHA256, telemetria SSE e retry com backoff.",
            tags: ["DLQ", "HMAC-SHA256", "SSE"],
            simLabel: "Simular Falha ERP",
            simSteps: [
              { text: "POST /webhook/erp [HMAC-SHA256 ✓] → enviando lote #402", tone: "info" },
              { text: "503 Service Unavailable • ERP destino fora do ar", tone: "err" },
              { text: "DLQ: evento retido com backoff exponencial (tentativa 2/3)", tone: "warn" },
              { text: "200 Reconciled • Lote processado + alerta SSE enviado", tone: "ok" }
            ]
          },
          {
            icon: "fas fa-vial",
            title: "QA & Produção",
            desc: "Validação estrita na borda (Zod/Pydantic), containers Docker reproduzíveis, testes de casos de borda e rastreabilidade orientada a SLA.",
            tags: ["Docker", "Zod / Pydantic", "SLA"],
            simLabel: "Testar Borda (422)",
            simSteps: [
              { text: "POST /assets { amount: -50, serial: '' }", tone: "info" },
              { text: "Zod/Pydantic: barrado na borda antes de tocar no PostgreSQL", tone: "warn" },
              { text: "422 Unprocessable Entity • 0 linhas afetadas no banco", tone: "ok" },
              { text: "Log JSON gravado com X-Request-ID • SLA intacto", tone: "ok" }
            ]
          }
        ]
      },
      projetos: {
        badge: "PRODUÇÃO & ENGENHARIA",
        title: "Sistemas em Destaque",
        subtitle: "Aplicações reais projetadas do zero com foco em arquitetura escalável, integridade relacional e automação de processos.",
        storyModeBadge: "STORIES DE ENGENHARIA",
        storyHint: "Toque nas laterais ou use as setas para navegar pelos projetos",
        liveDemoBtn: "Acessar Live Demo ↗",
        repoBtn: "Ver Código no GitHub ↗",
        stories: [
          {
            id: "payledger-api",
            badge: "FINTECH BACKEND // PYTHON & FASTAPI",
            status: "ATOMIC LEDGER // ACID",
            indicatorColor: "#34d399",
            title: "PayLedger: Payment & Digital Wallet API",
            tagline: "API transacional de carteira digital com ledger imutável append-only em centavos, prevenção de deadlocks (SELECT FOR UPDATE), idempotência real e webhooks HMAC-SHA256.",
            printSrc: "/payledger.png",
            printAlt: "Print da arquitetura e trace transacional do PayLedger API",
            urlPill: "github.com/aarongmn7/payledger-api",
            techs: ["python", "postgresql", "docker", "git"],
            demoLink: "",
            codeLink: "https://github.com/aarongmn7/payledger-api"
          },
          {
            id: "nexus-erp-bridge",
            badge: "ENTERPRISE INTEGRATION // SSE & DLQ",
            status: "TOLERÂNCIA FISCAL R$ 0,01",
            indicatorColor: "#ef4444",
            title: "Nexus Bridge: Conciliação ERP & DLQ",
            tagline: "Malha de integração e conciliação financeira para ERPs (TOTVS, SAP, Sankhya, Omie) com retenção preventiva de anomalias fiscais em Dead-Letter Queue e telemetria via SSE.",
            printSrc: "/nexus.png",
            printAlt: "Print da malha de conciliação financeira e mesa de resolução DLQ do Nexus Bridge",
            urlPill: "github.com/aarongmn7/nexus-erp-bridge",
            techs: ["react", "nodejs", "postgresql", "vite"],
            demoLink: "",
            codeLink: "https://github.com/aarongmn7/nexus-erp-bridge"
          },
          {
            id: "axon-workflow-engine",
            badge: "AI ORCHESTRATOR // KAHN DAG 60FPS",
            status: "ZERO CANVAS LIBS",
            indicatorColor: "#a855f7",
            title: "Axon Workflow Engine: Visual AI & DAG",
            tagline: "Orquestrador visual de agentes autônomos de IA e grafos direcionados acíclicos (DAG) com ordenação topológica de Kahn, canvas vetorial 60 FPS puro e banco Dual-Mode.",
            printSrc: "/axon.png",
            printAlt: "Print do canvas espacial DAG e console de execução do Axon Workflow Engine",
            urlPill: "github.com/aarongmn7/axon-workflow-engine",
            techs: ["react", "nodejs", "postgresql", "tailwind"],
            demoLink: "",
            codeLink: "https://github.com/aarongmn7/axon-workflow-engine"
          },
          {
            id: "radar-vagas",
            badge: "JORNAL TECH // ZERO-DEP",
            status: "DIÁRIO 09:00 BRT",
            indicatorColor: "#10b981",
            title: "Radar de Vagas Remotas Tech",
            tagline: "Boletim diário automatizado de oportunidades 100% remotas com coleta multi-fonte e scoring algorítmico.",
            printSrc: "/radar-vagas.png",
            printAlt: "Print da interface do Radar de Vagas Remotas Tech",
            urlPill: "radar.aaron.dev.br",
            techs: ["nodejs", "javascript", "git"],
            demoLink: "https://radar.aaron.dev.br/",
            codeLink: "https://github.com/aarongmn7/radarvagas"
          },
          {
            id: "field-telemetry-pwa",
            badge: "OFFLINE-FIRST PWA // WEB CRYPTO SHA-256",
            status: "CANVAS 2D POD // SYNC",
            indicatorColor: "#f59e0b",
            title: "FieldSync: Offline-First Field Telemetry PWA",
            tagline: "PWA para operações críticas em zonas sem sinal com fila Outbox resiliente, canhoto digital antifraude georreferenciado em Canvas 2D, assinatura touch e hash SHA-256.",
            printSrc: "/fieldsync.png",
            printAlt: "Print do chassi mobile PWA e central de telemetria do FieldSync",
            urlPill: "github.com/aarongmn7/field-telemetry-pwa",
            techs: ["react", "nodejs", "postgresql", "html5"],
            demoLink: "",
            codeLink: "https://github.com/aarongmn7/field-telemetry-pwa"
          },
          {
            id: "mini-erp-gestao-ativos",
            badge: "ERP BACKEND // NODE.JS, ZOD & SQL",
            status: "GESTÃO DE ATIVOS // RBAC",
            indicatorColor: "#38bdf8",
            title: "Mini-ERP: Gestão de Ativos & Inventário",
            tagline: "Sistema de gestão de ativos de TI com API REST em Node.js/Express, validação estrita de contratos com Zod, queries SQL/Knex, controle de movimentações e painel operacional.",
            printSrc: "/mini-erp.png",
            printAlt: "Print do painel de gestão de ativos de TI do Mini-ERP",
            urlPill: "github.com/aarongmn7/mini-erp-gestao-ativos",
            techs: ["nodejs", "express", "postgresql", "react"],
            demoLink: "",
            codeLink: "https://github.com/aarongmn7/mini-erp-gestao-ativos"
          }
        ]
      },
      trajetoria: {
        title: "Trajetória Profissional & Acadêmica",
        hint: "Roda interativa — clique nos cards ou nas setas para girar",
        pause: "Pausar rotação",
        play: "Retomar rotação",
        items: [
          {
            date: "Out 2026 – Atual",
            statusType: "current",
            statusLabel: "ATUAL",
            tag: "LIDERANÇA & IA • SÁB 14H–17H",
            role: "Bolsista Articulador em IA & Dev (FOCCO) — UNEMAT",
            desc: "Liderança do projeto 'Do Texto ao Código com IA' aos sábados (Seg–Sex 100% livre). Condução de Pair Programming, Code Review e engenharia de prompts em equipe multidisciplinar."
          },
          {
            date: "Mai 2026 – Atual",
            statusType: "current",
            statusLabel: "ATUAL",
            tag: "QA DE ERP & INFRA MSP",
            role: "Estagiário de QA & Infraestrutura — Ephex Tecnologia",
            desc: "Validação de regras de negócio, testes funcionais e mapeamento de bugs em sistema ERP, além de administração de Firewall, redes corporativas e suporte N1/N2 multi-clientes."
          },
          {
            date: "Mar 2026 – Mai 2026",
            statusType: "past",
            statusLabel: "ENCERRADO",
            tag: "SUPORTE N1 & REDES",
            role: "Suporte Técnico Interno — Interfibras Telecomunicações",
            desc: "Diagnóstico de incidentes de conectividade, roteadores e redes em provedor de internet, com gestão de chamados, acesso remoto e escalonamento orientado a SLA."
          },
          {
            date: "Abr 2025 – Dez 2025",
            statusType: "past",
            statusLabel: "ENCERRADO",
            tag: "DADOS & PROCESSOS",
            role: "Estagiário — Prefeitura Municipal de Rondonópolis",
            desc: "Organização e controle de dados administrativos em planilhas, atualização de registros internos, análise documental e atendimento operacional ao público."
          },
          {
            date: "Jul 2025 – Jul 2029",
            statusType: "academic",
            statusLabel: "FACULDADE • CURSANDO",
            tag: "GRADUAÇÃO • CRA 7.71",
            role: "Bacharelado em Ciência da Computação — UNEMAT",
            desc: "Nota máxima (10.0) em Algoritmos e Lab. de Programação I e II, e 9.7 em Gestão de Projetos de Software. Organizador da VII SECOMP (80h) e coautor em projeto de extensão (60h)."
          }
        ]
      },
      contato: {
        label: "CONTATO",
        title: "Vamos conversar sobre uma oportunidade ou projeto.",
        desc: "Escolha um horário direto na minha agenda ou, se preferir rapidez, envie uma mensagem pelo WhatsApp ou e-mail.",
        btnEmail: "ENVIAR E-MAIL",
        btnCopyEmail: "Copiar E-mail",
        copied: "E-mail copiado!",
        btnWa: "WhatsApp",
        calendarTitle: "Agendar reunião com Aaron",
        waText: "Olá Aaron! Vi seu portfólio e achei seu perfil Dev muito interessante. Vamos conversar?"
      },
      cmdk: {
        placeholder: "Buscar seção, projeto ou ação...",
        empty: "Nenhum comando encontrado.",
        copiedToast: "E-mail copiado: aarongmn7@gmail.com"
      },
      recruiterModal: {
        triggerBtn: "Resumo 30s (RH)",
        badge: "MODO RECRUTADOR • 30 SEGUNDOS",
        role: "Desenvolvedor Backend Júnior",
        availability: "100% Remoto • Seg–Sex em horário comercial (FOCCO apenas aos sábados 14h–17h)",
        stackLabel: "Stack Principal",
        projectsLabel: "Top 3 Projetos Backend",
        experienceLabel: "Vivência Real",
        experienceText: "QA de ERP + Infra/Firewall (Ephex Tecnologia) • Liderança IA & Code Review (FOCCO/UNEMAT) • Ciência da Computação UNEMAT (CRA 7.71).",
        scheduleBtn: "Agendar Call"
      },
      certificados: {
        backBtn: "← Voltar para o Portfólio",
        title: "Licenças e Certificações",
        subtitle: "Formação complementar verificada em Engenharia de Software Fullstack, Inteligência Artificial, Cloud, Containers e Cibersegurança.",
        viewBtn: "Ver Perfil & Credenciais no LinkedIn ↗",
        items: [
          {
            id: 1,
            titulo: "Projeto Fullstack do ZERO (React + Node.js + PostgreSQL + TypeScript)",
            instituicao: "Formação Prática em Engenharia Fullstack",
            categoria: "Full Stack Development"
          },
          {
            id: 2,
            titulo: "Arquitetura de Software & Design de Sistemas Modernos",
            instituicao: "Engenharia & Padrões de Arquitetura",
            categoria: "Software Architecture"
          },
          {
            id: 3,
            titulo: "Microsoft Azure AI Fundamentals (AI-900)",
            instituicao: "Microsoft / Cloud & Inteligência Artificial",
            categoria: "Cloud & AI"
          },
          {
            id: 4,
            titulo: "BluePex® Certified Cybersecurity Framework Professional",
            instituicao: "BluePex Cybersecurity",
            categoria: "Segurança & Firewall"
          },
          {
            id: 5,
            titulo: "Docker para Desenvolvedores",
            instituicao: "DevOps & Conteinerização",
            categoria: "Infra & Containers"
          },
          {
            id: 6,
            titulo: "Projetos de Sistemas de TI & Modelagem",
            instituicao: "Engenharia de Sistemas",
            categoria: "Análise & Sistemas"
          },
          {
            id: 7,
            titulo: "Programação Orientada a Objetos (POO)",
            instituicao: "Fundamentos de Engenharia de Software",
            categoria: "Ciência da Computação"
          },
          {
            id: 8,
            titulo: "Linguagem de Programação Python & Automação",
            instituicao: "Desenvolvimento & Scripts",
            categoria: "Backend & Data"
          }
        ]
      },
      footer: {
        rights: "TODOS OS DIREITOS RESERVADOS.",
        sideQuest: "Side Quest: Cyber Survivor"
      },
      swarm: {
        cursors: "cursores",
        scanning: "Escaneando arquitetura…",
        building: "Montando",
        ready: "pronto",
        active: "Cursores ativos",
        paused: "Pausado",
        tour: "Tour",
        stop: "Parar",
        pauseTitle: "Pausar/Ocultar cursores",
        resumeTitle: "Retomar cursores",
        replayTitle: "Reconstruir coreografia"
      }
    }
  },
  en: {
    translation: {
      header: {
        nav: {
          home: "Home",
          about: "About",
          skills: "Skills",
          projects: "Projects",
          trajectory: "Trajectory",
          certifications: "Certifications"
        },
        contact: "Contact"
      },
      hero: {
        liveRemote: "100% Remote (Mon–Fri)",
        termPlaceholder: "type a command (e.g. help, curl /health, stack)...",
        title: "Backend Engineer <br/>& API Architecture.",
        description: "Backend Developer focused on Node.js, Python (FastAPI), TypeScript, and relational modeling in PostgreSQL. I translate critical business rules into resilient APIs, queues/DLQ, and scalable systems, combining QA rigor, Docker, and AI-assisted development — with React as an end-to-end complement.",
        btnSolutions: "View Solutions",
        btnContact: "Contact Me",
        metrics: {
          m1Title: "Backend & APIs",
          m1Desc: "Node.js, Python, TS & PostgreSQL",
          m2Title: "AI & Automation",
          m2Desc: "LLM Pipelines & Agents",
          m3Title: "QA & Infra",
          m3Desc: "Testing, Docker & Networks"
        },
        terminalTitle: "process_automation",
        logs: [
          { text: "[INFO] Initializing Node.js backend server...", type: "log-info" },
          { text: "[INFO] Connecting to PostgreSQL database... OK", type: "log-info" },
          { text: "[INFO] Validating Prisma ORM schema...", type: "log-info" },
          { text: "[DATA] Running automated data capture...", type: "log-warning" },
          { text: "[DATA] Scanning REST API endpoints...", type: "log-warning" },
          { text: "[DATA] 14,820 records validated in queue.", type: "log-warning" },
          { text: "[SUCCESS] SQL transaction completed successfully.", type: "log-success" },
          { text: "[AI] Orchestrating LLM extraction pipeline...", type: "log-ai" },
          { text: "[AI] Structuring validated JSON payload...", type: "log-ai" },
          { text: "[SUCCESS] Data triage and SLA completed.", type: "log-success" },
          { text: "[SEC] Checking RBAC policies and Firewall...", type: "log-info" },
          { text: "[INFO] Dispatching integration webhooks...", type: "log-info" },
          { text: "[SUCCESS] 200 OK response from services.", type: "log-success" },
          { text: "[INFO] Checking Docker container health...", type: "log-info" },
          { text: "[SUCCESS] Operation completed with zero bottlenecks.", type: "log-success" },
          { text: "[STATUS] Pipeline active. Monitoring...", type: "log-ai" }
        ]
      },
      sobre: {
        subtitle: "Junior Backend Developer | Node.js, Python, TypeScript & PostgreSQL",
        status: "Available 100% Remote (Mon–Fri) • Junior Backend",
        title: "Who am I?",
        p1: "Operating at the intersection of backend software engineering and quality assurance. The cleanest code in the world loses its value if the business rule fails. With this mindset, I build resilient APIs and systems from scratch using Node.js, Python (FastAPI), TypeScript, and PostgreSQL — integrating React whenever end-to-end delivery is needed.",
        p2: "In my daily work with Software Quality Assurance (QA) and support, I directly handle failure mapping, test execution, and business rule validation in complex ERP systems. This experience trained me to anticipate bugs before they hit production and maintain a highly critical eye on application architecture.",
        p3: "Core Stack — Back-end & Data: Node.js, Python (FastAPI), TypeScript, REST APIs, PostgreSQL & SQL | Infra & QA: Docker, Git/GitHub, Automated/Functional Testing, ERP QA & Networking/Firewall | Front-end (Complement): React & JavaScript."
      },
      habilidades: {
        badge: "STACK & ENGINEERING",
        title: "What I use to build.",
        subtitle: "Technologies and tools I use daily to engineer scalable, high-performance, production-ready software.",
        statusPulse: "CONTINUOUS PIPELINE // LIVE",
        track1Label: "CORE DEV & SOFTWARE ENGINEERING",
        track2Label: "AI, INFRASTRUCTURE, QA & NETWORKING",
        footer: "Open to adopting new languages, frameworks, and tools tailored to strategic project requirements."
      },
      pilares: {
        badge: "ARCHITECTURE & RIGOR",
        title: "How I think Backend.",
        subtitle: "Engineering principles I apply to APIs, databases, and critical integrations.",
        simRunning: "Running...",
        simReplay: "Run again",
        items: [
          {
            icon: "fas fa-database",
            title: "ACID & Concurrency",
            desc: "Monetary values stored in integer BIGINT cents, ordered row locking (SELECT FOR UPDATE) against deadlocks, and Idempotency-Key enforcement.",
            tags: ["BIGINT", "SELECT FOR UPDATE", "Idempotency-Key"],
            simLabel: "Test Idempotency",
            simSteps: [
              { text: "POST /transfers [Key: tx_981a] → ordered lock (id 12, 45)", tone: "info" },
              { text: "201 Created • Atomic Debit/Credit (-$150.00 in BIGINT)", tone: "ok" },
              { text: "RETRY POST /transfers [Key: tx_981a] (duplicate)", tone: "warn" },
              { text: "200 Replayed • Idempotent cache returned (0 duplicates)", tone: "ok" }
            ]
          },
          {
            icon: "fas fa-shield-alt",
            title: "Resilience & Queues",
            desc: "Preventive failure retention in Dead-Letter Queues (DLQ), HMAC-SHA256 signed webhooks, real-time SSE telemetry, and backoff retries.",
            tags: ["DLQ", "HMAC-SHA256", "SSE"],
            simLabel: "Simulate ERP Failure",
            simSteps: [
              { text: "POST /webhook/erp [HMAC-SHA256 ✓] → sending batch #402", tone: "info" },
              { text: "503 Service Unavailable • Target ERP unreachable", tone: "err" },
              { text: "DLQ: event retained with exponential backoff (retry 2/3)", tone: "warn" },
              { text: "200 Reconciled • Batch processed + SSE alert emitted", tone: "ok" }
            ]
          },
          {
            icon: "fas fa-vial",
            title: "QA & Production",
            desc: "Strict boundary validation (Zod/Pydantic), reproducible Docker containers, edge-case automated tests, and SLA-driven observability.",
            tags: ["Docker", "Zod / Pydantic", "SLA"],
            simLabel: "Test Edge Case (422)",
            simSteps: [
              { text: "POST /assets { amount: -50, serial: '' }", tone: "info" },
              { text: "Zod/Pydantic: blocked at boundary before hitting PostgreSQL", tone: "warn" },
              { text: "422 Unprocessable Entity • 0 database rows affected", tone: "ok" },
              { text: "JSON log recorded with X-Request-ID • SLA intact", tone: "ok" }
            ]
          }
        ]
      },
      projetos: {
        badge: "PRODUCTION & ENGINEERING",
        title: "Featured Systems",
        subtitle: "Real-world applications built from scratch focusing on scalable architecture, relational data integrity, and process automation.",
        storyModeBadge: "ENGINEERING STORIES",
        storyHint: "Tap sides or use arrow keys to navigate through projects",
        liveDemoBtn: "Live Demo ↗",
        repoBtn: "View on GitHub ↗",
        stories: [
          {
            id: "payledger-api",
            badge: "FINTECH BACKEND // PYTHON & FASTAPI",
            status: "ATOMIC LEDGER // ACID",
            indicatorColor: "#34d399",
            title: "PayLedger: Payment & Digital Wallet API",
            tagline: "Transactional digital wallet API featuring append-only immutable ledger in integer cents, deadlock prevention (SELECT FOR UPDATE), strict idempotency, and HMAC-SHA256 webhooks.",
            printSrc: "/payledger.png",
            printAlt: "Screenshot of PayLedger API architecture and live transactional trace",
            urlPill: "github.com/aarongmn7/payledger-api",
            techs: ["python", "postgresql", "docker", "git"],
            demoLink: "",
            codeLink: "https://github.com/aarongmn7/payledger-api"
          },
          {
            id: "nexus-erp-bridge",
            badge: "ENTERPRISE INTEGRATION // SSE & DLQ",
            status: "ZERO-TOLERANCE AUDIT",
            indicatorColor: "#ef4444",
            title: "Nexus Bridge: ERP Reconciliation & DLQ",
            tagline: "Enterprise ERP integration and financial reconciliation mesh (TOTVS, SAP, Sankhya, Omie) with preventive Dead-Letter Queue anomaly retention and real-time SSE telemetry.",
            printSrc: "/nexus.png",
            printAlt: "Screenshot of Nexus Bridge financial reconciliation mesh and DLQ resolution drawer",
            urlPill: "github.com/aarongmn7/nexus-erp-bridge",
            techs: ["react", "nodejs", "postgresql", "vite"],
            demoLink: "",
            codeLink: "https://github.com/aarongmn7/nexus-erp-bridge"
          },
          {
            id: "axon-workflow-engine",
            badge: "AI ORCHESTRATOR // KAHN DAG 60FPS",
            status: "ZERO CANVAS LIBS",
            indicatorColor: "#a855f7",
            title: "Axon Workflow Engine: Visual AI & DAG",
            tagline: "Visual orchestrator for autonomous AI agents and Directed Acyclic Graphs (DAG) with Kahn's topological sorting, native 60 FPS vector canvas, and Dual-Mode database.",
            printSrc: "/axon.png",
            printAlt: "Screenshot of Axon Workflow Engine spatial DAG canvas and execution console",
            urlPill: "github.com/aarongmn7/axon-workflow-engine",
            techs: ["react", "nodejs", "postgresql", "tailwind"],
            demoLink: "",
            codeLink: "https://github.com/aarongmn7/axon-workflow-engine"
          },
          {
            id: "radar-vagas",
            badge: "TECH JOURNAL // ZERO-DEP",
            status: "DAILY 09:00 BRT",
            indicatorColor: "#10b981",
            title: "Tech Remote Jobs Radar",
            tagline: "Automated daily gazette of 100% remote jobs with multi-source harvesting and algorithmic scoring.",
            printSrc: "/radar-vagas.png",
            printAlt: "Screenshot of the Tech Remote Jobs Radar interface",
            urlPill: "radar.aaron.dev.br",
            techs: ["nodejs", "javascript", "git"],
            demoLink: "https://radar.aaron.dev.br/",
            codeLink: "https://github.com/aarongmn7/radarvagas"
          },
          {
            id: "field-telemetry-pwa",
            badge: "OFFLINE-FIRST PWA // WEB CRYPTO SHA-256",
            status: "CANVAS 2D POD // SYNC",
            indicatorColor: "#f59e0b",
            title: "FieldSync: Offline-First Field Telemetry PWA",
            tagline: "Offline-First mobile PWA for critical field operations with resilient Outbox queue, anti-fraud geo-stamped Proof of Delivery in Canvas 2D, touch signature, and SHA-256 hashing.",
            printSrc: "/fieldsync.png",
            printAlt: "Screenshot of FieldSync mobile PWA chassis and telemetry hub",
            urlPill: "github.com/aarongmn7/field-telemetry-pwa",
            techs: ["react", "nodejs", "postgresql", "html5"],
            demoLink: "",
            codeLink: "https://github.com/aarongmn7/field-telemetry-pwa"
          },
          {
            id: "mini-erp-gestao-ativos",
            badge: "ERP BACKEND // NODE.JS, ZOD & SQL",
            status: "ASSET MANAGEMENT // RBAC",
            indicatorColor: "#38bdf8",
            title: "Mini-ERP: IT Asset & Inventory Management",
            tagline: "IT asset management system featuring a Node.js/Express REST API, strict Zod schema validation, SQL/Knex queries, asset lifecycle tracking, and operational dashboard.",
            printSrc: "/mini-erp.png",
            printAlt: "Screenshot of the Mini-ERP IT asset management dashboard",
            urlPill: "github.com/aarongmn7/mini-erp-gestao-ativos",
            techs: ["nodejs", "express", "postgresql", "react"],
            demoLink: "",
            codeLink: "https://github.com/aarongmn7/mini-erp-gestao-ativos"
          }
        ]
      },
      trajetoria: {
        title: "Professional & Academic Trajectory",
        hint: "Interactive wheel — click cards or arrows to spin",
        pause: "Pause rotation",
        play: "Resume rotation",
        items: [
          {
            date: "Oct 2026 – Present",
            statusType: "current",
            statusLabel: "CURRENT",
            tag: "LEADERSHIP & AI • SAT 2–5 PM",
            role: "AI & Dev Project Fellow (FOCCO) — UNEMAT",
            desc: "Leading 'From Text to Code with AI' on Saturdays (Mon–Fri 100% available). Running Pair Programming, Code Review, and prompt engineering with a multidisciplinary team."
          },
          {
            date: "May 2026 – Present",
            statusType: "current",
            statusLabel: "CURRENT",
            tag: "ERP QA & MSP INFRA",
            role: "QA & Infrastructure Intern — Ephex Tecnologia",
            desc: "Business rule validation, functional testing, and bug mapping on an ERP system, plus Firewall administration, corporate networking, and multi-client N1/N2 IT support."
          },
          {
            date: "Mar 2026 – May 2026",
            statusType: "past",
            statusLabel: "PAST",
            tag: "TIER 1 SUPPORT & NETWORKS",
            role: "Internal Technical Support — Interfibras Telecomunicações",
            desc: "Connectivity, router, and network incident diagnostics at an ISP, handling ticket triage, remote troubleshooting, and SLA-driven escalation."
          },
          {
            date: "Apr 2025 – Dec 2025",
            statusType: "past",
            statusLabel: "PAST",
            tag: "DATA & OPERATIONS",
            role: "Intern — Municipality of Rondonópolis",
            desc: "Administrative data organization and tracking in spreadsheets, internal record updates, document analysis, and operational support."
          },
          {
            date: "Jul 2025 – Jul 2029",
            statusType: "academic",
            statusLabel: "UNIVERSITY • IN PROGRESS",
            tag: "B.SC. DEGREE • GPA 7.71",
            role: "B.Sc. in Computer Science — UNEMAT",
            desc: "Top grades (10.0) in Algorithms & Programming Lab I and II, and 9.7 in Software Project Management. Organizer at VII SECOMP (80h) and co-author in an extension project (60h)."
          }
        ]
      },
      contato: {
        label: "CONTACT",
        title: "Let's talk about an opportunity or project.",
        desc: "Pick a time slot directly on my calendar or, if you prefer a quick chat, send me a direct message via WhatsApp or email.",
        btnEmail: "SEND EMAIL",
        btnCopyEmail: "Copy Email",
        copied: "Email copied!",
        btnWa: "WhatsApp",
        calendarTitle: "Schedule a meeting with Aaron",
        waText: "Hi Aaron! I saw your portfolio and found your developer profile very interesting. Let's talk?"
      },
      cmdk: {
        placeholder: "Search section, project, or action...",
        empty: "No commands found.",
        copiedToast: "Email copied: aarongmn7@gmail.com"
      },
      recruiterModal: {
        triggerBtn: "30s Summary (HR)",
        badge: "RECRUITER MODE • 30 SECONDS",
        role: "Junior Backend Developer",
        availability: "100% Remote • Mon–Fri business hours (FOCCO only on Saturdays 2–5 PM BRT)",
        stackLabel: "Core Stack",
        projectsLabel: "Top 3 Backend Projects",
        experienceLabel: "Real-World Experience",
        experienceText: "ERP QA + Infra/Firewall (Ephex Tecnologia) • AI Leadership & Code Review (FOCCO/UNEMAT) • B.Sc. Computer Science UNEMAT (GPA 7.71).",
        scheduleBtn: "Schedule Call"
      },
      certificados: {
        backBtn: "← Back to Portfolio",
        title: "Licenses & Certifications",
        subtitle: "Verified continuing education in Fullstack Software Engineering, Artificial Intelligence, Cloud, Containers, and Cybersecurity.",
        viewBtn: "View Profile & Credentials on LinkedIn ↗",
        items: [
          {
            id: 1,
            titulo: "Fullstack Project from Scratch (React + Node.js + PostgreSQL + TypeScript)",
            instituicao: "Practical Fullstack Engineering Training",
            categoria: "Full Stack Development"
          },
          {
            id: 2,
            titulo: "Software Architecture & Modern System Design",
            instituicao: "Engineering & Architecture Patterns",
            categoria: "Software Architecture"
          },
          {
            id: 3,
            titulo: "Microsoft Azure AI Fundamentals (AI-900)",
            instituicao: "Microsoft / Cloud & Artificial Intelligence",
            categoria: "Cloud & AI"
          },
          {
            id: 4,
            titulo: "BluePex® Certified Cybersecurity Framework Professional",
            instituicao: "BluePex Cybersecurity",
            categoria: "Security & Firewall"
          },
          {
            id: 5,
            titulo: "Docker for Developers",
            instituicao: "DevOps & Containerization",
            categoria: "Infra & Containers"
          },
          {
            id: 6,
            titulo: "IT Systems Design & Modeling",
            instituicao: "Systems Engineering",
            categoria: "Systems Analysis"
          },
          {
            id: 7,
            titulo: "Object-Oriented Programming (OOP)",
            instituicao: "Software Engineering Foundations",
            categoria: "Computer Science"
          },
          {
            id: 8,
            titulo: "Python Programming & Automation",
            instituicao: "Development & Scripting",
            categoria: "Backend & Data"
          }
        ]
      },
      footer: {
        rights: "ALL RIGHTS RESERVED.",
        sideQuest: "Side Quest: Cyber Survivor"
      },
      swarm: {
        cursors: "cursors",
        scanning: "Scanning architecture…",
        building: "Building",
        ready: "ready",
        active: "Active cursors",
        paused: "Paused",
        tour: "Tour",
        stop: "Stop",
        pauseTitle: "Pause/Hide cursors",
        resumeTitle: "Resume cursors",
        replayTitle: "Replay choreography"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'pt',
    fallbackLng: 'pt',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
