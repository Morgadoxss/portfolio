import { useEffect, useRef, useState } from 'react'
import { FOTO, baixarCurriculo } from './assets'

const GITHUB = 'https://github.com/Morgadoxss'
const LINKEDIN = 'https://www.linkedin.com/in/guilherme-broggio-de-sousa-65332a324'
const EMAIL = 'guibroggio@gmail.com'
const WHATSAPP_BASE = 'https://wa.me/5511992690636?text='

const WHATSAPP_SUBJECTS = [
  {
    label: 'Oportunidade de estágio',
    message: 'Olá, Guilherme! Vi seu portfólio e quero conversar sobre uma oportunidade de estágio.'
  },
  {
    label: 'Contratação / vaga de trabalho',
    message:
      'Olá, Guilherme! Vi seu portfólio e quero conversar sobre uma oportunidade de trabalho/contratação.'
  },
  {
    label: 'Quero um site ou sistema',
    message:
      'Olá, Guilherme! Vi seu portfólio e quero conversar sobre a criação de um site/sistema.'
  },
  {
    label: 'Outro assunto',
    message: 'Olá, Guilherme! Vi seu portfólio e quero conversar.'
  }
]

function whatsappLink(message: string) {
  return WHATSAPP_BASE + encodeURIComponent(message)
}

type ProjectCategory = 'ia' | 'dados' | 'sistemas' | 'python'

type Project = {
  name: string
  tagline: string
  origin: string
  description: string
  problem: string
  did: string
  result: string
  highlights: string[]
  stack: string[]
  category: ProjectCategory
  site: string
  repo: string
  accent: string
  print?: string
}

const PROJECT_FILTERS: { id: 'todos' | ProjectCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'sistemas', label: 'Java · C++ · C#' },
  { id: 'dados', label: 'Dados & BI' },
  { id: 'ia', label: 'IA & Full-Stack' },
  { id: 'python', label: 'Python' }
]

const PROJECTS: Project[] = [
  {
    name: 'VagaCerta',
    tagline: 'Currículo com IA e busca de vagas',
    origin: 'Projeto autoral · GitHub Pages + Supabase',
    description:
      'Adapta o currículo para cada vaga com IA automática, mede a aderência da candidatura e reúne busca de vagas reais e alertas por e-mail — no ar via GitHub Pages + Supabase.',
    problem:
      'Adaptar o currículo para cada vaga consome tempo e as oportunidades ficam espalhadas em vários portais. Sem ajustar o conteúdo à descrição da vaga, a candidatura perde aderência logo na triagem.',
    did:
      'Construí a plataforma em React, TypeScript e Supabase (Auth, Postgres com RLS e Edge Functions) com adaptação automática de currículo por IA, prévia fiel ao PDF, busca de vagas reais (incluindo PCD), treino de entrevista e alertas por e-mail.',
    result:
      'No ar no GitHub Pages com backend serverless no Supabase, testável agora sem servidor dormindo: importa currículo, adapta com IA automática e envia alertas de vagas com dados isolados por conta (RLS).',
    highlights: [
      'Currículo adaptado com IA e prévia fiel ao PDF',
      'Busca de vagas reais com filtros, incluindo vagas PCD e tipo de deficiência',
      'Alertas de vagas novas e treino de entrevista',
      'Login seguro e dados isolados por conta no Supabase (RLS)'
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'IA'],
    category: 'ia',
    site: 'https://morgadoxss.github.io/vagacerta-preview/',
    repo: 'https://github.com/Morgadoxss/vagacerta-preview',
    accent: '#2563EB',
    print: 'prints/vagacerta.jpg'
  },
  {
    name: 'FluentIA',
    tagline: 'Inglês e espanhol para brasileiros',
    origin: 'Projeto autoral · GitHub Pages + Supabase',
    description:
      'Plataforma de inglês e espanhol para brasileiros: 285 lições do A1 ao Nativo+, áudio natural em duas vozes, tutor de IA, pronúncia pelo microfone, revisão espaçada e prova de saída.',
    problem:
      'Apps genéricos de idioma não corrigem os vícios típicos de quem fala português, prometem fluência rápida e mantêm o aluno clicando em exercícios isolados sem praticar fala real.',
    did:
      'Desenvolvi em JavaScript puro a trilha por nível em inglês (185 lições) e espanhol (100 lições), com gramática em PT-BR voltada às armadilhas de brasileiros, áudio natural em duas vozes, ditado, avaliação de pronúncia pelo microfone, tutor de IA (Modo Dante) e revisão espaçada sincronizada no Supabase.',
    result:
      '285 lições completas publicadas no GitHub Pages (30 capítulos de inglês e 20 de espanhol), testáveis agora em modo visitante ou conta própria com progresso salvo e correção por IA.',
    highlights: [
      '285 lições: 185 de inglês e 100 de espanhol, do A1 ao Nativo+',
      'Áudio natural em duas vozes, feminina e masculina, em todas as lições',
      'Tutor de IA direto, que corrige vícios de brasileiro sem passar pano',
      'Pronúncia pelo microfone, revisão espaçada e prova de saída por nível'
    ],
    stack: ['JavaScript', 'GitHub Pages', 'Supabase', 'IA'],
    category: 'ia',
    site: 'https://morgadoxss.github.io/fluentia/',
    repo: 'https://github.com/Morgadoxss/fluentia',
    accent: '#10B981',
    print: 'prints/fluentia.jpg'
  },
  {
    name: 'Gestão de Estoque',
    tagline: 'Compras, estoque e notas fiscais',
    origin: 'Origem: rotina na Nadir',
    description:
      'Controle de compras, recebimento, estoque, expedição e notas fiscais de entrada, com dashboard de indicadores estilo Power BI. Baseado na minha rotina real na indústria de vidro (Nadir).',
    problem:
      'Na minha rotina como assistente administrativo na Nadir (indústria de vidro), compras de insumos, recebimento, estoque, expedição e notas fiscais de entrada precisavam bater — qualquer divergência em planilha solta travava o setor.',
    did:
      'Transformei esse fluxo em sistema web (React, TypeScript e Node) unindo matérias-primas, embalagens e produtos acabados, pedidos de compra, movimentações, notas fiscais e dashboard estilo Power BI com segmentadores e cross-filtering.',
    result:
      'Fluxo de compras a expedição centralizado e no ar no GitHub Pages, testável agora sem login, com KPIs de valor em estoque, alertas de mínimo e movimentação dos últimos 14 dias.',
    highlights: [
      'Compras de insumos e controle de estoque',
      'Recebimento, expedição e notas fiscais de entrada',
      'Dashboard de indicadores em estilo Power BI',
      'Baseado na minha rotina real na indústria'
    ],
    stack: ['React', 'TypeScript', 'Node', 'Dashboard'],
    category: 'dados',
    site: 'https://morgadoxss.github.io/gestao-de-estoque/',
    repo: 'https://github.com/Morgadoxss/gestao-de-estoque',
    accent: '#7C3AED',
    print: 'prints/estoque.jpg'
  },
  {
    name: 'HelpDesk Pro',
    tagline: 'Chamados de suporte com SLA',
    origin: 'Origem: rotina na Sniper',
    description:
      'Sistema de chamados de suporte técnico com triagem, prioridades, prazos de SLA, timeline de atendimento e dashboard estilo Power BI. Nasceu da minha rotina real na Sniper.',
    problem:
      'Na minha rotina como assistente técnico na Sniper, chamados sem prioridade e sem prazo viravam fila desorganizada: demandas urgentes esperavam atrás de pedidos simples e ninguém via o que estava atrasado.',
    did:
      'Modelei um service desk completo (React, TypeScript e Node) com abertura numerada de chamados, SLA automático por prioridade (4h, 8h, 24h e 72h), atribuição de técnicos, timeline com soluções e dashboard estilo Power BI com gauge de meta de 90% de SLA.',
    result:
      'Central de suporte no ar no GitHub Pages, pronta para testar abertura, triagem, resolução e métricas de SLA/backlog em tempo real, demonstrando organização de atendimento N1/N2.',
    highlights: [
      'Chamados com prioridade, status e prazo de SLA',
      'Histórico e comentários em cada atendimento',
      'Dashboard de indicadores em estilo Power BI',
      'Filtros para encontrar o chamado certo rápido'
    ],
    stack: ['React', 'TypeScript', 'Node', 'Dashboard'],
    category: 'dados',
    site: 'https://morgadoxss.github.io/helpdesk-pro/',
    repo: 'https://github.com/Morgadoxss/helpdesk-pro',
    accent: '#118DFF',
    print: 'prints/helpdesk.jpg'
  },
  {
    name: 'Conciliador NF-e',
    tagline: 'Auditoria de XMLs em Java 21',
    origin: 'Origem: rotina na Nadir e B4B Imports',
    description:
      'Motor em Java 21 (zero dependências) que lê XMLs de NF-e, valida CNPJ/chave (módulo 11), confere totais/ICMS com BigDecimal e cruza cada nota com o pedido de compra.',
    problem:
      'Conferir NF-e e nota de carga contra pedidos de compra manualmente deixa passar divergências de preço, quantidade faltante, imposto fora do padrão ou CNPJ inválido.',
    did:
      'Desenvolvi em Java 21 (records, BigDecimal, DOM XML com proteção XXE) um conciliador multi-itens que audita CNPJ/chave de 44 dígitos, confere ICMS/IPI/frete com tolerância de 2% no preço e exporta CSV, SQL, JSON e painel HTML (GitHub Primer Dark · Ribbon / BI).',
    result:
      '72 XMLs multi-itens (200 itens, Jul–Dez 2026: 44 conferidas, 21 divergentes, 7 pendentes), 32 testes automatizados e painel no ar com inspetor XML×Pedido e validador Mod-11 ao vivo.',
    highlights: [
      '72 NF-es multi-itens (6 meses, ICMS + IPI + frete)',
      'Inspetor XML × Pedido item a item + ranking de risco',
      'Validador ao vivo de CNPJ, chave 44 díg. (Mod-11) e XML',
      'Parser XML com proteção XXE e exportação CSV/SQL/JSON'
    ],
    stack: ['Java 21', 'XML', 'SQL', 'BigDecimal'],
    category: 'sistemas',
    site: 'https://morgadoxss.github.io/conciliador-nfe-java/',
    repo: 'https://github.com/Morgadoxss/conciliador-nfe-java',
    accent: '#1F6FEB',
    print: 'prints/conciliador-nfe.jpg'
  },
  {
    name: 'Motor Curva ABC',
    tagline: 'Pareto e ponto de pedido em C++20',
    origin: 'Origem: estoque industrial e e-commerce',
    description:
      'Motor em C++20 (CMake + CTest, -O3) que processa 100 mil movimentações CSV em 28 ms, classifica Curva ABC (80/15/5%) e calcula estoque de segurança e ponto de reposição.',
    problem:
      'Em estoques com grande volume de movimentações, tratar todos os SKUs com o mesmo peso em planilhas lentas causa ruptura em itens críticos e capital parado em baixo giro.',
    did:
      'Implementei em C++20 um parser CSV bufferizado com std::from_chars e motor estatístico para Curva A/B/C, desvio padrão (σ), estoque de segurança (Z·σ·√L) e relatório HTML com gráfico de Pareto e simulador.',
    result:
      '100.000 movimentações (48 SKUs) processadas em 28,21 ms (3,54M linhas/s), CTest 100% aprovado no CI e painel interativo no ar no GitHub Pages com simulação de nível de serviço.',
    highlights: [
      'Benchmark real: 100.000 linhas em 28,21 ms (3,54M linhas/s)',
      'Curva ABC (Pareto), desvio padrão, ES e ponto de pedido',
      'Gráfico de Pareto SVG + simulador de Z e lead time',
      'Zero dependências externas, CMake + CTest no CI'
    ],
    stack: ['C++20', 'CMake', 'CTest', 'Estatística'],
    category: 'sistemas',
    site: 'https://morgadoxss.github.io/curva-abc-cpp/',
    repo: 'https://github.com/Morgadoxss/curva-abc-cpp',
    accent: '#4F46E5',
    print: 'prints/curva-abc.jpg'
  },
  {
    name: 'Margem Marketplaces',
    tagline: 'Lucro líquido e preço em C# / .NET 8',
    origin: 'Origem: rotina na B4B Imports',
    description:
      'Motor financeiro e Minimal API em C# / .NET 8 que aplica taxas de Mercado Livre, Shopee e Magalu, frete e imposto, aponta SKUs no prejuízo e sugere preço para 15% de margem.',
    problem:
      'Vender em marketplaces sem descontar comissão por anúncio, taxa fixa de ticket baixo (R$ 6 no ML < R$ 79 / R$ 4 na Shopee), frete e imposto esconde anúncios dando prejuízo.',
    did:
      'Construí em C# / .NET 8 (decimal financeiro, zero NuGets) o motor de regras por canal, endpoints Minimal API (/api/summary, /api/skus, /api/simulate), exportação CSV e dashboard com simulador de precificação.',
    result:
      '24 anúncios auditados (6 no prejuízo sinalizados com preço sugerido), 11 testes aprovados no CI e simulador interativo publicado no GitHub Pages.',
    highlights: [
      'Regras reais: ML Clássico/Premium (<R$ 79), Shopee e Magalu',
      'Cálculo de break-even e preço mínimo para 15% de margem',
      'ASP.NET Core Minimal API + exportação CSV/JSON',
      'Simulador interativo de precificação por canal no navegador'
    ],
    stack: ['C#', '.NET 8', 'ASP.NET', 'Financeiro'],
    category: 'sistemas',
    site: 'https://morgadoxss.github.io/margem-marketplaces-dotnet/',
    repo: 'https://github.com/Morgadoxss/margem-marketplaces-dotnet',
    accent: '#6D28D9',
    print: 'prints/margem-marketplaces.jpg'
  },
  {
    name: 'Tá Barato?',
    tagline: 'Comparação e monitoramento de preços',
    origin: 'Projeto autoral · GitHub Pages',
    description:
      'Comparador e monitor de preços entre Amazon, Americanas e Carrefour, com histórico em gráfico, selo de menor preço e alertas de queda quando o produto atinge o valor-alvo.',
    problem:
      'O mesmo eletrônico muda de preço entre lojas e promoções boas somem rápido; conferir Amazon, Americanas e Carrefour manualmente todo dia não funciona.',
    did:
      'Criei um comparador e monitor de preços (React, TypeScript e Node) que consulta múltiplas lojas, destaca o menor preço, registra o histórico em gráfico e dispara alerta no site ao atingir o preço-alvo.',
    result:
      'Comparador no ar no GitHub Pages, testável agora para pesquisar produtos, acompanhar histórico de variação e configurar alertas de oferta em uma única tela.',
    highlights: [
      'Comparação de preços entre Amazon, Americanas e Carrefour',
      'Histórico de preço de cada produto',
      'Alertas de queda de preço no próprio site',
      'Busca pelo modelo exato, filtros e produtos salvos'
    ],
    stack: ['React', 'TypeScript', 'Node', 'GitHub Pages'],
    category: 'dados',
    site: 'https://morgadoxss.github.io/monitor-de-precos/',
    repo: 'https://github.com/Morgadoxss/monitor-de-precos',
    accent: '#0F9B8E',
    print: 'prints/tabarato.jpg'
  },
  {
    name: 'Controle Financeiro',
    tagline: 'Finanças pessoais em Python',
    origin: 'Projeto autoral · Python + Dashboard',
    description:
      'Controle de receitas e despesas com saldo, meta mensal de economia, gastos por categoria, evolução de 6 meses em dashboard estilo Power BI e exportação em CSV. Back-end em Python (FastAPI + SQLite).',
    problem:
      'Sem registrar receitas e despesas de forma estruturada, o dinheiro do mês some sem visibilidade por categoria e a meta de economia fica só na intenção.',
    did:
      'Desenvolvi em Python uma API REST (FastAPI + SQLite) com dashboard estilo Power BI contendo segmentador mensal, KPIs, barra de meta, gráficos por categoria e evolução de 6 meses, mais exportação em CSV compatível com Excel.',
    result:
      'Aplicação financeira no ar no GitHub Pages para testar lançamentos, filtros por mês/categoria e exportação de CSV pronto para análise no Excel ou Power BI.',
    highlights: [
      'Receitas, despesas, saldo e meta de economia do mês',
      'Despesas por categoria e evolução de 6 meses',
      'Backend em Python com FastAPI e SQLite',
      'Exportação em CSV para abrir no Excel'
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'Dashboard'],
    category: 'python',
    site: 'https://morgadoxss.github.io/controle-financeiro/',
    repo: 'https://github.com/Morgadoxss/controle-financeiro',
    accent: '#01B8AA',
    print: 'prints/financeiro.jpg'
  },
  {
    name: 'AutoPrime Veículos',
    tagline: 'Concessionária full-stack',
    origin: 'Origem: projeto de ADS na UMC',
    description:
      'Concessionária full-stack refeita a partir de um projeto da faculdade (UMC): catálogo com filtros, simulador de financiamento, agendamento de test drive e gestão de estoque em React/TS + Python/FastAPI + SQL.',
    problem:
      'Um projeto de concessionária da faculdade (ADS/UMC) era apenas um conjunto de telas estáticas, sem filtragem combinável, simulação de financiamento, persistência SQL ou gestão de estoque.',
    did:
      'Refiz o sistema de forma full-stack: front-end em React + TypeScript (catálogo, filtros, simulador de financiamento e agendamento de test drive) integrado a back-end em Python/FastAPI e banco SQL (SQLite).',
    result:
      'Concessionária interativa no ar no GitHub Pages, testável agora no catálogo, simulador e estoque — comprovando integração full-stack entre React/TypeScript, Python e SQL.',
    highlights: [
      'Catálogo de veículos com filtros e estoque',
      'Simulador de financiamento',
      'Agendamento de test drive',
      'React e TypeScript no front, Python e SQL no back-end'
    ],
    stack: ['React', 'TypeScript', 'Python', 'SQL'],
    category: 'python',
    site: 'https://morgadoxss.github.io/concessionaria/',
    repo: 'https://github.com/Morgadoxss/concessionaria',
    accent: '#B8860B',
    print: 'prints/autoprime.jpg'
  }
]

const SKILL_GROUPS: {
  title: string
  skills: string[]
  ondeUsei: { label: string; href: string }[]
}[] = [
  {
    title: 'Dados & BI',
    skills: ['Power BI', 'Dashboards', 'Power Query', 'Excel', 'SQL', 'PostgreSQL'],
    ondeUsei: [
      { label: 'Dashboard de vendas', href: '#dashboard' },
      { label: 'Dashboards Power BI — Nadir', href: 'power-bi/' },
      { label: 'Gestão de Estoque', href: 'https://morgadoxss.github.io/gestao-de-estoque/' }
    ]
  },
  {
    title: 'Desenvolvimento',
    skills: ['Python', 'Java', 'C++', 'C# (.NET)', 'React', 'TypeScript', 'Node', 'APIs REST'],
    ondeUsei: [
      { label: 'Conciliador NF-e (Java)', href: 'https://morgadoxss.github.io/conciliador-nfe-java/' },
      { label: 'Curva ABC (C++)', href: 'https://morgadoxss.github.io/curva-abc-cpp/' },
      { label: 'Margem Marketplaces (C#)', href: 'https://morgadoxss.github.io/margem-marketplaces-dotnet/' }
    ]
  },
  {
    title: 'Cloud & Sistemas',
    skills: ['Supabase', 'Git/GitHub', 'Office 365', 'SAP', 'JDE Edwards', 'Bling'],
    ondeUsei: [
      { label: 'VagaCerta (Supabase)', href: 'https://morgadoxss.github.io/vagacerta-preview/' },
      { label: 'FluentIA (Supabase)', href: 'https://morgadoxss.github.io/fluentia/' }
    ]
  },
  {
    title: 'Idiomas',
    skills: ['Inglês intermediário', 'Espanhol intermediário'],
    ondeUsei: [
      { label: 'FluentIA — inglês e espanhol', href: 'https://morgadoxss.github.io/fluentia/' }
    ]
  }
]

const EXPERIENCE: {
  role: string
  company: string
  period?: string
  place?: string
  points: string[]
}[] = [
  {
    role: 'Assistente de Operações e Dados',
    company: 'B4B Imports',
    period: 'set/2025 – ago/2026',
    points: [
      'Registro e controle de produtos, precificação, compras e emissão de notas fiscais via ERP Bling',
      'Cadastro e gestão de anúncios no Mercado Livre, Magazine Luiza e Shopee',
      'Planilhas e dashboards em Power BI para acompanhamento de vendas, giro de estoque e apoio a decisões',
      'Conferência de notas fiscais',
      'Baixa sistêmica e liberação de mercadorias para transporte'
    ]
  },
  {
    role: 'Assistente Técnico',
    company: 'Sniper Segurança e Serviços',
    period: 'fev/2025 – jul/2025',
    place: 'Suzano/SP',
    points: [
      'Configuração e manutenção de software',
      'Manutenção de hardware e equipamentos eletrônicos',
      'Testes funcionais e diagnósticos',
      'Atendimento e assistência técnica a usuários e clientes'
    ]
  },
  {
    role: 'Assistente Administrativo',
    company: 'Nadir',
    period: 'ago/2022 – jul/2024',
    points: [
      'Relatórios e planilhas de controle administrativo',
      'Suporte aos setores e organização de dados',
      'Arquivos e digitalização de documentos',
      'Conferência de faturas e notas fiscais',
      'Conferência de documentos e notas de carga, com contagem e identificação física',
      'Compras de insumos (areia, pallet, colmeia de papelão), controle de estoque, recebimento e expedição'
    ]
  }
]

function useTheme() {
  const [dark, setDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  )
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light')
    } catch {
      // sem persistência, tudo bem
    }
  }, [dark])
  return { dark, toggle: () => setDark((d) => !d) }
}

function Section({
  id,
  title,
  subtitle,
  compact = false,
  children
}: {
  id: string
  title: string
  subtitle?: string
  compact?: boolean
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      className={`mx-auto w-full max-w-5xl scroll-mt-20 px-5 ${
        compact ? 'py-8 sm:py-10' : 'py-12 sm:py-16'
      }`}
    >
      <div className="pf-rise">
        <h2 className="text-2xl font-extrabold tracking-tight text-[var(--pf-text)] sm:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-[var(--pf-muted)]">{subtitle}</p>
        )}
        <div className="mt-3 h-1 w-14 rounded-full bg-[var(--pf-accent)]" />
      </div>
      <div className={compact ? 'mt-6' : 'mt-8'}>{children}</div>
    </section>
  )
}


function ProjectPreview({ project }: { project: Project }) {
  const bars = [42, 68, 52, 84, 62, 96]
  if (project.print) {
    return (
      <div className="mb-3 overflow-hidden rounded-xl border border-[var(--pf-border)] bg-white">
        <div className="flex items-center gap-1.5 border-b border-black/10 bg-white px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#D13438]" />
          <span className="h-2 w-2 rounded-full bg-[#F2C811]" />
          <span className="h-2 w-2 rounded-full bg-[#107C10]" />
          <span className="ml-2 truncate text-[10px] font-semibold text-neutral-500">
            {project.site.replace(/^https:\/\/morgadoxss\.github\.io/, '').replace(/\/$/, '')}
          </span>
          <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            No ar · testável
          </span>
        </div>
        <img
          src={project.print}
          alt={`Tela real do site ${project.name}: ${project.tagline}`}
          className="block aspect-[8/5] w-full object-cover object-top"
          loading="lazy"
        />
      </div>
    )
  }
  return (
    <div
      role="img"
      aria-label={`Prévia visual do projeto ${project.name}: ${project.tagline}`}
      className="mb-4 overflow-hidden rounded-xl border border-[var(--pf-border)] bg-[#F3F2F1]"
    >
      <div className="flex items-center gap-1.5 border-b border-black/10 bg-white px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#D13438]" />
        <span className="h-2 w-2 rounded-full bg-[#F2C811]" />
        <span className="h-2 w-2 rounded-full bg-[#107C10]" />
        <span className="ml-2 truncate text-[10px] font-semibold text-neutral-500">
          {project.site.replace(/^https:\/\/morgadoxss\.github\.io/, '').replace(/\/$/, '')}
        </span>
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-neutral-800">{project.name}</span>
          <span
            className="rounded px-1.5 py-0.5 text-[9px] font-bold text-white"
            style={{ background: project.accent }}
          >
            NO AR
          </span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded bg-white p-1.5 shadow-sm">
              <div className="h-1.5 w-3/4 rounded bg-neutral-200" />
              <div
                className="mt-1.5 h-2.5 rounded"
                style={{ background: project.accent, width: `${55 + i * 18}%`, opacity: 0.85 }}
              />
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex h-14 items-end gap-1.5 rounded bg-white p-2 shadow-sm">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t"
              style={{ height: `${h}%`, background: project.accent, opacity: 0.45 + i * 0.1 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

const SALES: { mes: string; canal: string; vendas: number; pedidos: number }[] = [
  { mes: 'Jul', canal: 'Mercado Livre', vendas: 18400, pedidos: 142 },
  { mes: 'Jul', canal: 'Shopee', vendas: 9200, pedidos: 118 },
  { mes: 'Jul', canal: 'Magalu', vendas: 5100, pedidos: 41 },
  { mes: 'Ago', canal: 'Mercado Livre', vendas: 20100, pedidos: 156 },
  { mes: 'Ago', canal: 'Shopee', vendas: 10800, pedidos: 131 },
  { mes: 'Ago', canal: 'Magalu', vendas: 5800, pedidos: 46 },
  { mes: 'Set', canal: 'Mercado Livre', vendas: 19800, pedidos: 149 },
  { mes: 'Set', canal: 'Shopee', vendas: 12400, pedidos: 148 },
  { mes: 'Set', canal: 'Magalu', vendas: 6300, pedidos: 50 },
  { mes: 'Out', canal: 'Mercado Livre', vendas: 22900, pedidos: 171 },
  { mes: 'Out', canal: 'Shopee', vendas: 13900, pedidos: 162 },
  { mes: 'Out', canal: 'Magalu', vendas: 7100, pedidos: 55 },
  { mes: 'Nov', canal: 'Mercado Livre', vendas: 27400, pedidos: 203 },
  { mes: 'Nov', canal: 'Shopee', vendas: 17600, pedidos: 209 },
  { mes: 'Nov', canal: 'Magalu', vendas: 8900, pedidos: 68 },
  { mes: 'Dez', canal: 'Mercado Livre', vendas: 31200, pedidos: 228 },
  { mes: 'Dez', canal: 'Shopee', vendas: 19800, pedidos: 231 },
  { mes: 'Dez', canal: 'Magalu', vendas: 10400, pedidos: 79 }
]
const CANAIS = ['Todos', 'Mercado Livre', 'Shopee', 'Magalu']
const CANAL_COR: Record<string, string> = {
  'Mercado Livre': '#118DFF',
  Shopee: '#E8590C',
  Magalu: '#7C3AED'
}
const brl = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

function SalesDashboard() {
  const [canal, setCanal] = useState('Todos')
  const rows = SALES.filter((r) => canal === 'Todos' || r.canal === canal)
  const total = rows.reduce((a, r) => a + r.vendas, 0)
  const pedidos = rows.reduce((a, r) => a + r.pedidos, 0)
  const meses = ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map((mes) => ({
    mes,
    vendas: rows.filter((r) => r.mes === mes).reduce((a, r) => a + r.vendas, 0)
  }))
  const maxMes = Math.max(...meses.map((m) => m.vendas), 1)
  const porCanal = ['Mercado Livre', 'Shopee', 'Magalu'].map((c) => ({
    canal: c,
    vendas: SALES.filter((r) => r.canal === c).reduce((a, r) => a + r.vendas, 0)
  }))
  const totalGeral = porCanal.reduce((a, c) => a + c.vendas, 0)
  const rawPcts = porCanal.map((c) => (c.vendas / totalGeral) * 100)
  const floorPcts = rawPcts.map(Math.floor)
  const remPct = 100 - floorPcts.reduce((a, b) => a + b, 0)
  const pctOrder = rawPcts
    .map((p, i) => ({ i, frac: p - floorPcts[i] }))
    .sort((a, b) => b.frac - a.frac)
  const canalPcts = [...floorPcts]
  for (let k = 0; k < remPct; k++) canalPcts[pctOrder[k % pctOrder.length].i]++

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface2)] text-[var(--pf-text)] shadow-sm dark:bg-[#141923]">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#1F2430] px-4 py-2.5 text-white dark:bg-[#0D1118]">
        <span className="text-sm font-bold">Dashboard de vendas — marketplaces</span>
        <span className="text-xs text-neutral-300">Relatório estilo Power BI · dados demonstrativos</span>
      </div>
      <div className="p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Segmentador de canal de venda">
          <span className="text-xs font-bold uppercase tracking-wide text-[var(--pf-muted)]">Canal</span>
          {CANAIS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCanal(c)}
              aria-pressed={canal === c}
              className={`rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${
                canal === c
                  ? 'border-[#118DFF] bg-[#118DFF] text-white'
                  : 'border-[var(--pf-border)] bg-[var(--pf-surface)] text-[var(--pf-text)] hover:bg-neutral-100 dark:hover:bg-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {[
            { rotulo: 'Vendas (6 meses)', valor: brl(total) },
            { rotulo: 'Pedidos', valor: pedidos.toLocaleString('pt-BR') },
            { rotulo: 'Ticket médio', valor: brl(pedidos ? total / pedidos : 0) }
          ].map((kpi) => (
            <div key={kpi.rotulo} className="min-w-0 rounded-lg border border-[var(--pf-border)] bg-[var(--pf-surface)] p-3 shadow-sm sm:p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--pf-muted)]">{kpi.rotulo}</p>
              <p className="mt-1 truncate text-base font-extrabold text-[var(--pf-text)] sm:text-2xl">{kpi.valor}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-5">
          <div className="min-w-0 rounded-lg border border-[var(--pf-border)] bg-[var(--pf-surface)] p-3 shadow-sm sm:p-4 lg:col-span-3">
            <p className="text-sm font-bold text-[var(--pf-text)]">Vendas por mês</p>
            <div className="mt-3 flex h-36 items-end gap-1.5 sm:gap-3">
              {meses.map((m) => (
                <div key={m.mes} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                  <span className="whitespace-nowrap text-[10px] font-semibold text-[var(--pf-muted)] sm:hidden">{Math.round(m.vendas / 1000)}k</span>
                  <span className="hidden whitespace-nowrap text-[10px] font-semibold text-[var(--pf-muted)] sm:inline">{brl(m.vendas)}</span>
                  <div
                    className="w-full rounded-t bg-[#118DFF]"
                    style={{ height: `${Math.max(4, (m.vendas / maxMes) * 96)}px` }}
                    title={`${m.mes}: ${brl(m.vendas)}`}
                  />
                  <span className="text-xs font-semibold text-[var(--pf-muted)]">{m.mes}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="min-w-0 rounded-lg border border-[var(--pf-border)] bg-[var(--pf-surface)] p-3 shadow-sm sm:p-4 lg:col-span-2">
            <p className="text-sm font-bold text-[var(--pf-text)]">Participação por canal</p>
            <div className="mt-3 space-y-3">
              {porCanal.map((c, idx) => (
                <div key={c.canal}>
                  <div className="flex justify-between text-xs font-semibold text-[var(--pf-text)]">
                    <span>{c.canal}</span>
                    <span>{canalPcts[idx]}%</span>
                  </div>
                  <div className="mt-1 h-3 rounded-full bg-neutral-200 dark:bg-white/10">
                    <div
                      className="h-3 rounded-full"
                      style={{ width: `${(c.vendas / totalGeral) * 100}%`, background: CANAL_COR[c.canal] }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[var(--pf-muted)]">
              Mesmo tipo de acompanhamento que faço com Power BI e Power Query:
              vendas, giro e apoio a decisões a partir dos dados dos marketplaces.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<Project | null>(null)
  const [filter, setFilter] = useState<'todos' | ProjectCategory>('todos')
  const visibleProjects = PROJECTS.filter((p) => filter === 'todos' || p.category === filter)

  useEffect(() => {
    if (trackRef.current) trackRef.current.scrollTo({ left: 0, behavior: 'smooth' })
  }, [filter])

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selected])

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector<HTMLElement>('[data-project-card]')
    const amount = card ? card.offsetWidth + 16 : track.clientWidth * 0.85
    track.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos por área">
          {PROJECT_FILTERS.map((f) => {
            const count = PROJECTS.filter((p) => f.id === 'todos' || p.category === f.id).length
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'border-[var(--pf-accent)] bg-[var(--pf-accent)] text-[var(--pf-on-accent)] shadow-sm'
                    : 'border-[var(--pf-border)] bg-[var(--pf-surface)] text-[var(--pf-muted)] hover:bg-[var(--pf-surface2)] hover:text-[var(--pf-text)]'
                }`}
              >
                {f.label} <span className="opacity-75">({count})</span>
              </button>
            )
          })}
        </div>
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <span className="mr-1 text-xs font-semibold text-[var(--pf-muted)]">
            {visibleProjects.length} projeto{visibleProjects.length === 1 ? '' : 's'}
          </span>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Projeto anterior"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pf-border)] bg-[var(--pf-surface)] font-extrabold transition hover:bg-[var(--pf-surface2)]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Próximo projeto"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pf-border)] bg-[var(--pf-surface)] font-extrabold transition hover:bg-[var(--pf-surface2)]"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="pf-carousel -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-3 sm:mx-0 sm:px-1"
        aria-label="Projetos em carrossel"
      >
        {visibleProjects.map((project, i) => (
          <article
            key={project.name}
            data-project-card
            className="pf-rise flex w-[82%] shrink-0 snap-start flex-col rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] p-4 shadow-sm transition hover:shadow-md sm:w-[46%] lg:w-[31.5%]"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <ProjectPreview project={project} />
            <h3 className="text-lg font-extrabold tracking-tight">{project.name}</h3>
            <p className="mt-0.5 text-sm font-bold" style={{ color: project.accent }}>
              {project.tagline}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-[var(--pf-muted)]">
              {project.origin}
            </p>
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--pf-muted)]">
              {project.description}
            </p>
            <div className="mt-2.5 flex-1 rounded-lg bg-[var(--pf-surface2)] p-2.5 text-xs leading-relaxed text-[var(--pf-muted)]">
              <p className="line-clamp-2">
                <span className="font-bold text-[var(--pf-text)]">Resultado: </span>
                {project.result}
              </p>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[var(--pf-surface2)] px-2 py-0.5 text-[11px] font-bold text-[var(--pf-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSelected(project)}
              aria-haspopup="dialog"
              className="mt-3 w-full whitespace-nowrap rounded-lg border border-[var(--pf-border)] px-3 py-2 text-sm font-bold transition hover:bg-[var(--pf-surface2)]"
            >
              Ver estudo de caso →
            </button>
            <div className="mt-2 flex gap-2">
              <a
                href={project.site}
                target="_blank"
                rel="noreferrer"
                className="flex-1 whitespace-nowrap rounded-lg px-3 py-2 text-center text-sm font-bold text-white shadow transition hover:brightness-110"
                style={{ background: project.accent }}
              >
                Testar no ar ↗
              </a>
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="flex-1 whitespace-nowrap rounded-lg border border-[var(--pf-border)] px-3 py-2 text-center text-sm font-bold transition hover:bg-[var(--pf-surface2)]"
              >
                Código ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="overflow-y-auto p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    No ar · testável agora
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--pf-muted)]">
                    {selected.origin}
                  </span>
                </div>
                <h3
                  id="project-dialog-title"
                  className="mt-2 text-2xl font-extrabold tracking-tight"
                >
                  {selected.name}
                </h3>
                <p className="mt-0.5 text-sm font-bold" style={{ color: selected.accent }}>
                  {selected.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fechar detalhes do projeto"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-lg font-bold transition hover:bg-[var(--pf-surface2)]"
              >
                ×
              </button>
            </div>

            <h4 className="mt-6 text-sm font-extrabold uppercase tracking-wide text-[var(--pf-muted)]">
              1. O problema
            </h4>
            <p className="mt-1.5 leading-relaxed text-[var(--pf-muted)]">{selected.problem}</p>

            <h4 className="mt-5 text-sm font-extrabold uppercase tracking-wide text-[var(--pf-muted)]">
              2. O que eu fiz
            </h4>
            <p className="mt-1.5 leading-relaxed text-[var(--pf-muted)]">{selected.did}</p>

            <h4 className="mt-5 text-sm font-extrabold uppercase tracking-wide text-[var(--pf-muted)]">
              3. O resultado
            </h4>
            <p
              className="mt-1.5 border-l-2 pl-3 leading-relaxed text-[var(--pf-text)]"
              style={{ borderColor: selected.accent }}
            >
              {selected.result}
            </p>

            <h4 className="mt-5 text-sm font-extrabold uppercase tracking-wide text-[var(--pf-muted)]">
              Destaques
            </h4>
            <ul className="mt-2 space-y-1.5 text-[var(--pf-muted)]">
              {selected.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: selected.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selected.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[var(--pf-surface2)] px-2.5 py-1 text-[11px] font-bold text-[var(--pf-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            </div>
            <div className="flex shrink-0 gap-2.5 border-t border-[var(--pf-border)] bg-[var(--pf-surface)] px-6 py-4">
              <a
                href={selected.site}
                target="_blank"
                rel="noreferrer"
                className="flex-1 whitespace-nowrap rounded-lg px-3 py-2.5 text-center text-sm font-bold text-white shadow transition hover:brightness-110"
                style={{ background: selected.accent }}
              >
                Testar no ar ↗
              </a>
              <a
                href={selected.repo}
                target="_blank"
                rel="noreferrer"
                className="flex-1 whitespace-nowrap rounded-lg border border-[var(--pf-border)] px-3 py-2.5 text-center text-sm font-bold transition hover:bg-[var(--pf-surface2)]"
              >
                Ver código no GitHub ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const { dark, toggle } = useTheme()
  const [whatsappOpen, setWhatsappOpen] = useState(false)

  useEffect(() => {
    if (!whatsappOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWhatsappOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [whatsappOpen])

  return (
    <div className="min-h-screen bg-[var(--pf-bg)] text-[var(--pf-text)]">
      {/* topo */}
      <header className="sticky top-0 z-10 border-b border-[var(--pf-border)] bg-[var(--pf-bg)]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-1 px-3 py-3 sm:gap-2 sm:px-5">
          <a href="#inicio" className="flex shrink-0 items-center gap-2 sm:gap-3">
            <img
              src={FOTO}
              alt="Foto de Guilherme Broggio Sousa"
              className="h-10 w-10 shrink-0 rounded-full object-cover shadow"
              width={40}
              height={40}
            />
            <span className="hidden whitespace-nowrap font-extrabold tracking-tight sm:block">
              Guilherme Broggio Sousa
            </span>
            <span className="hidden whitespace-nowrap text-[15px] font-extrabold tracking-tight min-[430px]:block sm:hidden">
              Guilherme
            </span>
          </a>
          <nav className="flex shrink-0 items-center gap-0 text-[13px] font-semibold sm:gap-2 sm:text-sm">
            <a
              href="#projetos"
              className="whitespace-nowrap rounded-lg px-1.5 py-2.5 text-[var(--pf-muted)] transition hover:bg-[var(--pf-surface2)] hover:text-[var(--pf-text)] sm:px-3 sm:py-2"
            >
              Projetos
            </a>
            <a
              href="#sobre"
              className="hidden rounded-lg px-3 py-2 text-[var(--pf-muted)] transition hover:bg-[var(--pf-surface2)] hover:text-[var(--pf-text)] sm:block"
            >
              Sobre
            </a>
            <a
              href="#habilidades"
              className="hidden rounded-lg px-3 py-2 text-[var(--pf-muted)] transition hover:bg-[var(--pf-surface2)] hover:text-[var(--pf-text)] md:block"
            >
              Habilidades
            </a>
            <a
              href="#experiencia"
              className="hidden rounded-lg px-3 py-2 text-[var(--pf-muted)] transition hover:bg-[var(--pf-surface2)] hover:text-[var(--pf-text)] sm:block"
            >
              Experiência
            </a>
            <a
              href="#formacao"
              className="hidden rounded-lg px-3 py-2 text-[var(--pf-muted)] transition hover:bg-[var(--pf-surface2)] hover:text-[var(--pf-text)] md:block"
            >
              Formação
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub de Guilherme Broggio Sousa"
              title="GitHub"
              className="whitespace-nowrap rounded-lg px-1.5 py-2.5 text-[var(--pf-muted)] transition hover:bg-[var(--pf-surface2)] hover:text-[var(--pf-text)] sm:px-3 sm:py-2"
            >
              GitHub
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn de Guilherme Broggio Sousa"
              title="LinkedIn"
              className="whitespace-nowrap rounded-lg px-1.5 py-2.5 text-[var(--pf-muted)] transition hover:bg-[var(--pf-surface2)] hover:text-[var(--pf-text)] sm:px-3 sm:py-2"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={toggle}
              aria-label={dark ? 'Usar tema claro' : 'Usar tema escuro'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-lg transition hover:bg-[var(--pf-surface2)] sm:ml-1"
            >
              {dark ? '☀️' : '🌙'}
            </button>
          </nav>
        </div>
      </header>

      {/* hero */}
      <section id="inicio" className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-[-15%] h-80 w-80 rounded-full bg-[#118DFF]/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 left-[-10%] h-80 w-80 rounded-full bg-[#2563EB]/15 blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-5xl px-5 pb-6 pt-6 sm:pb-8 sm:pt-8">
          <div className="pf-rise flex items-center gap-4">
            <img
              src={FOTO}
              alt="Foto de Guilherme Broggio Sousa"
              className="h-20 w-20 shrink-0 rounded-full object-cover shadow-lg ring-2 ring-[var(--pf-accent)] sm:h-24 sm:w-24"
              width={96}
              height={96}
            />
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--pf-accent)]">
                Suzano/SP
              </p>
              <p className="text-sm font-semibold text-[var(--pf-muted)]">
                Em busca de estágio em TI ou Dados
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                Disponível para estágio presencial (Suzano/SP e região), híbrido ou remoto · início imediato
              </p>
            </div>
          </div>

          <h1
            className="pf-rise mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
            style={{ animationDelay: '60ms' }}
          >
            Guilherme Broggio Sousa
          </h1>
          <p
            className="pf-rise mt-3 text-xl font-bold text-[var(--pf-accent)] sm:text-2xl"
            style={{ animationDelay: '120ms' }}
          >
            Dados, suporte técnico e sistemas web
          </p>
          <p
            className="pf-rise mt-3 max-w-2xl text-base leading-relaxed text-[var(--pf-muted)] sm:text-lg"
            style={{ animationDelay: '180ms' }}
          >
            Estudante de Análise e Desenvolvimento de Sistemas na UMC, em busca de estágio em TI ou Dados. Transformo rotinas reais de suporte, operações e dados em dashboards e sistemas web no ar — usando Power BI, Python, React, TypeScript e Supabase.
          </p>

          <div
            className="pf-rise mt-5 flex flex-wrap gap-3"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="#projetos"
              className="rounded-xl bg-[var(--pf-accent)] px-6 py-3 font-bold text-[var(--pf-on-accent)] shadow transition hover:brightness-110"
            >
              Ver projetos
            </a>
            <button
              type="button"
              onClick={baixarCurriculo}
              className="rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] px-6 py-3 font-bold transition hover:bg-[var(--pf-surface2)]"
            >
              Baixar currículo (PDF)
            </button>
            <button
              type="button"
              onClick={() => setWhatsappOpen(true)}
              aria-haspopup="dialog"
              className="rounded-xl bg-[#128C4B] px-6 py-3 font-bold text-white shadow transition hover:brightness-110"
            >
              WhatsApp
            </button>
          </div>
          <div
            className="pf-rise mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-[var(--pf-muted)]"
            style={{ animationDelay: '280ms' }}
          >
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="transition hover:text-[var(--pf-accent)]">
              LinkedIn ↗
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="transition hover:text-[var(--pf-accent)]">
              GitHub ↗
            </a>
            <a href={`mailto:${EMAIL}`} className="transition hover:text-[var(--pf-accent)]">
              {EMAIL}
            </a>
          </div>

          {/* resumo em números — assinatura visual de dashboard */}
          <div
            className="pf-rise mt-6 overflow-hidden rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface2)] shadow-sm"
            style={{ animationDelay: '320ms' }}
            aria-label="Resumo em números"
          >
            <div className="flex items-center justify-between gap-2 bg-[#1F2430] px-4 py-2 text-white dark:bg-[#0D1118]">
              <span className="text-xs font-bold uppercase tracking-wide">Resumo</span>
              <span className="text-xs text-neutral-300">Power BI · Python · React · Supabase</span>
            </div>
            <div className="grid grid-cols-3 gap-2 p-2 sm:gap-3 sm:p-3">
              {[
                { valor: '10', rotulo: 'projetos publicados' },
                { valor: '4', rotulo: 'dashboards Power BI' },
                { valor: '3', rotulo: 'experiências profissionais' }
              ].map((kpi) => (
                <div
                  key={kpi.rotulo}
                  className="rounded-lg border border-[var(--pf-border)] bg-[var(--pf-surface)] p-3 shadow-sm sm:p-4"
                >
                  <p className="text-2xl font-extrabold tracking-tight text-[var(--pf-accent)] sm:text-3xl">
                    {kpi.valor}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold leading-snug text-[var(--pf-muted)] sm:text-xs">
                    {kpi.rotulo}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* projetos — logo depois do hero, em carrossel */}
      <Section
        id="projetos"
        title="Projetos"
        subtitle="10 sistemas no ar pelo GitHub Pages, testáveis agora — cada um com estudo de caso (problema, solução e resultado) e código aberto no GitHub."
        compact
      >
        <ProjectsCarousel />
      </Section>

      {/* dashboard de vendas — prova de dados/BI */}
      <Section
        id="dashboard"
        title="Dashboard de vendas"
        subtitle="Relatório estilo Power BI com segmentadores que filtram os visuais, como os que uso para acompanhar vendas em marketplaces. Dados demonstrativos."
        compact
      >
        <div className="pf-rise mb-6 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] p-6 shadow-sm sm:p-8">
          <h3 className="text-lg font-bold text-[var(--pf-text)]">Dashboards Power BI — minha rotina na Nadir</h3>
          <p className="mt-2 leading-relaxed text-[var(--pf-muted)]">
            Na Nadir, eu construía relatórios em Power BI para acompanhar o estoque de insumos de produção, os
            EPIs e materiais de operação, as requisições internas e de manutenção e a conferência de notas
            fiscais. Recriei esses quatro relatórios no mesmo padrão — segmentadores e gráficos interativos que
            filtram todos os visuais ao clicar — com dados ilustrativos, sem nenhum dado interno da empresa.
          </p>
          <a
            href="power-bi/"
            className="mt-4 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--pf-accent,#2563eb)] px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
          >
            Abrir os dashboards Power BI ↗
          </a>
        </div>
        <SalesDashboard />
      </Section>

      {/* sobre */}
      <Section id="sobre" title="Sobre">
        <div className="pf-rise rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] p-6 shadow-sm sm:p-8">
          <p className="leading-relaxed text-[var(--pf-muted)]">
            Curso <strong className="text-[var(--pf-text)]">Análise e Desenvolvimento de Sistemas na UMC</strong> e gosto de resolver problemas concretos com tecnologia. Nas minhas experiências na <strong className="text-[var(--pf-text)]">Nadir</strong>, na <strong className="text-[var(--pf-text)]">Sniper</strong> e na <strong className="text-[var(--pf-text)]">B4B Imports</strong>, vivi de perto o que trava o dia a dia: chamados sem prioridade, estoque desalinhado, conferência de notas e planilhas difíceis de atualizar.
          </p>
          <p className="mt-4 leading-relaxed text-[var(--pf-muted)]">
            Por isso cada projeto deste portfólio nasceu de uma necessidade real — do <strong className="text-[var(--pf-text)]">HelpDesk Pro</strong> ao <strong className="text-[var(--pf-text)]">Gestão de Estoque</strong>, passando por <strong className="text-[var(--pf-text)]">VagaCerta</strong> e <strong className="text-[var(--pf-text)]">FluentIA</strong> com IA e Supabase. Tenho perfil organizado, aprendo rápido e busco um{' '}
            <strong className="text-[var(--pf-text)]">estágio em TI ou Dados (presencial, híbrido ou remoto)</strong>.
          </p>
        </div>
      </Section>

      {/* habilidades */}
      <Section
        id="habilidades"
        title="Habilidades"
        subtitle="O que uso no dia a dia, agrupado por área."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, i) => (
            <div
              key={group.title}
              className="pf-rise rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] p-6 shadow-sm"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <h3 className="font-extrabold tracking-tight">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="whitespace-nowrap rounded-full bg-[var(--pf-surface2)] px-2.5 py-1 text-xs font-semibold text-[var(--pf-text)] sm:text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <p className="mt-4 border-t border-[var(--pf-border)] pt-3 text-sm leading-relaxed text-[var(--pf-muted)]">
                <span className="font-bold text-[var(--pf-text)]">Onde usei:</span>{' '}
                {group.ondeUsei.map((item, j) => (
                  <span key={item.label}>
                    {j > 0 && ' · '}
                    <a
                      href={item.href}
                      {...(item.href.startsWith('#')
                        ? {}
                        : { target: '_blank', rel: 'noreferrer' })}
                      className="font-semibold text-[var(--pf-accent)] underline decoration-[var(--pf-accent)]/40 underline-offset-2 transition hover:decoration-[var(--pf-accent)]"
                    >
                      {item.label}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* experiência */}
      <Section id="experiencia" title="Experiência">
        <ol className="relative ml-2 border-l-2 border-[var(--pf-border)]">
          {EXPERIENCE.map((job, i) => (
            <li
              key={`${job.company}-${job.role}`}
              className="pf-rise relative pb-10 pl-8 last:pb-0"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-[var(--pf-bg)] bg-[var(--pf-accent)]" />
              <p className="text-sm font-bold uppercase tracking-wide text-[var(--pf-accent)]">
                {[job.period, job.place].filter(Boolean).join(' · ') || 'Experiência'}
              </p>
              <h3 className="mt-1 text-lg font-extrabold tracking-tight">
                {job.role} <span className="text-[var(--pf-muted)]">— {job.company}</span>
              </h3>
              <ul className="mt-2 space-y-1.5 text-[var(--pf-muted)]">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pf-accent)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      {/* formação */}
      <Section id="formacao" title="Formação">
        <div className="pf-rise rounded-2xl border-2 border-[var(--pf-accent)]/50 bg-[var(--pf-surface)] p-6 shadow-sm sm:p-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[var(--pf-accent)]">
            Cursando
          </p>
          <h3 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Análise e Desenvolvimento de Sistemas
          </h3>
          <p className="mt-1 text-lg text-[var(--pf-muted)]">
            Universidade de Mogi das Cruzes
          </p>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            {
              status: 'Concluído',
              title: 'Guarda Mirim',
              place: 'Guarda Mirim - Suzano'
            },
            {
              status: 'Concluído',
              title: 'Serviço Militar - Obrigatório',
              place: 'Exército Brasileiro'
            },
            {
              status: 'Concluído',
              title: 'Office 365',
              place: 'System: Escola de Informática'
            }
          ].map((item) => (
            <div
              key={item.title}
              className="pf-rise rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] p-4 shadow-sm"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--pf-accent)]">
                {item.status}
              </p>
              <h3 className="mt-1 font-extrabold tracking-tight">{item.title}</h3>
              <p className="mt-0.5 text-sm text-[var(--pf-muted)]">{item.place}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* rodapé / contato */}
      <footer className="border-t border-[var(--pf-border)]">
        <div className="mx-auto w-full max-w-5xl px-5 py-12 text-center">
          <img
            src={FOTO}
            alt="Foto de Guilherme Broggio Sousa"
            className="mx-auto h-14 w-14 rounded-full object-cover shadow"
            width={56}
            height={56}
          />
          <h2 className="mt-5 text-2xl font-extrabold tracking-tight">
            Vamos conversar?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[var(--pf-muted)]">
            Disponível para estágio presencial (Suzano/SP e região), híbrido ou remoto, com início imediato. Baixe meu currículo ou me chame no WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={baixarCurriculo}
              className="inline-block rounded-xl bg-[var(--pf-accent)] px-6 py-3 font-bold text-[var(--pf-on-accent)] shadow transition hover:brightness-110"
            >
              Baixar currículo (PDF)
            </button>
            <button
              type="button"
              onClick={() => setWhatsappOpen(true)}
              aria-haspopup="dialog"
              className="inline-block rounded-xl bg-[#128C4B] px-6 py-3 font-bold text-white shadow transition hover:brightness-110"
            >
              WhatsApp
            </button>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-xl bg-[#0A66C2] px-6 py-3 font-bold text-white shadow transition hover:brightness-110"
            >
              LinkedIn ↗
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] px-6 py-3 font-bold transition hover:bg-[var(--pf-surface2)]"
            >
              github.com/Morgadoxss ↗
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-block rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] px-6 py-3 font-bold transition hover:bg-[var(--pf-surface2)]"
            >
              {EMAIL}
            </a>
          </div>
          <p className="mt-10 text-sm text-[var(--pf-muted)]">
            © 2026 Guilherme Broggio Sousa · Suzano/SP
          </p>
        </div>
      </footer>

      {/* seletor de assunto do WhatsApp */}
      {whatsappOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center"
          onClick={() => setWhatsappOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="whatsapp-dialog-title"
            className="w-full max-w-md rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="whatsapp-dialog-title"
                  className="text-xl font-extrabold tracking-tight"
                >
                  Chamar no WhatsApp
                </h2>
                <p className="mt-1 text-sm text-[var(--pf-muted)]">
                  Sobre o que você quer conversar?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappOpen(false)}
                aria-label="Fechar"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-lg font-bold transition hover:bg-[var(--pf-surface2)]"
              >
                ×
              </button>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              {WHATSAPP_SUBJECTS.map((subject) => (
                <a
                  key={subject.label}
                  href={whatsappLink(subject.message)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setWhatsappOpen(false)}
                  className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] px-5 py-3 text-left font-bold transition hover:border-[#128C4B] hover:bg-[#128C4B]/10"
                >
                  <span>{subject.label}</span>
                  <span aria-hidden className="text-[#128C4B]">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
