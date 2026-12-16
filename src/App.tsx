import { useEffect, useRef, useState } from 'react'

const GITHUB = 'https://github.com/Morgadoxss'
const EMAIL = 'guibroggio@gmail.com'

type Project = {
  name: string
  tagline: string
  description: string
  stack: string[]
  site: string
  repo: string
  accent: string
}

const PROJECTS: Project[] = [
  {
    name: 'VagaCerta',
    tagline: 'Currículo com IA e busca de vagas',
    description:
      'Adapta o currículo para cada vaga com inteligência artificial, mostra a aderência da candidatura e reúne vagas para buscar e se candidatar em um só lugar.',
    stack: ['React', 'TypeScript', 'Node', 'IA (Gemini)'],
    site: 'https://vagacerta-preview.onrender.com',
    repo: 'https://github.com/Morgadoxss/vagacerta-preview',
    accent: '#2563EB'
  },
  {
    name: 'Tá Barato?',
    tagline: 'Comparação e monitoramento de preços',
    description:
      'Compara preços entre lojas, acompanha o histórico de cada produto e avisa quando o preço cai — feito para não perder promoção.',
    stack: ['React', 'TypeScript', 'Node', 'Render'],
    site: 'https://monitor-de-precos-k6j7.onrender.com',
    repo: 'https://github.com/Morgadoxss/monitor-de-precos',
    accent: '#0F9B8E'
  },
  {
    name: 'HelpDesk Pro',
    tagline: 'Chamados de suporte com SLA',
    description:
      'Sistema de chamados de suporte técnico com prioridades, prazos de SLA, histórico de atendimento e dashboard de indicadores em estilo Power BI. Inspirado na rotina real de service desk.',
    stack: ['React', 'TypeScript', 'Node', 'Dashboard'],
    site: 'https://helpdesk-pro-t2xi.onrender.com',
    repo: 'https://github.com/Morgadoxss/helpdesk-pro',
    accent: '#118DFF'
  },
  {
    name: 'Gestão de Estoque',
    tagline: 'Compras, estoque e notas fiscais',
    description:
      'Controle de compras, recebimento, estoque, expedição e levantamento de notas fiscais de entrada, com dashboard de indicadores em estilo Power BI. Inspirado na rotina de uma indústria de vidro.',
    stack: ['React', 'TypeScript', 'Node', 'Dashboard'],
    site: 'https://gestao-de-estoque-2pc6.onrender.com',
    repo: 'https://github.com/Morgadoxss/gestao-de-estoque',
    accent: '#7C3AED'
  },
  {
    name: 'Controle Financeiro',
    tagline: 'Finanças pessoais em Python',
    description:
      'Controle de receitas e despesas com saldo do mês, meta de economia, despesas por categoria e evolução de 6 meses em dashboard estilo Power BI. Backend em Python com FastAPI e SQLite, exportação em CSV.',
    stack: ['Python', 'FastAPI', 'SQLite', 'Dashboard'],
    site: 'https://controle-financeiro-yipv.onrender.com',
    repo: 'https://github.com/Morgadoxss/controle-financeiro',
    accent: '#01B8AA'
  },
  {
    name: 'AutoPrime Veículos',
    tagline: 'Concessionária full-stack',
    description:
      'Site de concessionária refeito de um projeto da faculdade: catálogo com filtros, simulador de financiamento, agendamento de test drive e controle de estoque. Front em React e TypeScript, back-end em Python com FastAPI e banco SQL.',
    stack: ['React', 'TypeScript', 'Python', 'SQL'],
    site: 'https://concessionaria-971d.onrender.com',
    repo: 'https://github.com/Morgadoxss/concessionaria',
    accent: '#B8860B'
  }
]

const SKILL_GROUPS: { title: string; skills: string[] }[] = [
  {
    title: 'Dados & BI',
    skills: ['Power BI', 'Dashboards', 'Power Query', 'Excel', 'SQL']
  },
  {
    title: 'Desenvolvimento',
    skills: ['Python', 'Java', 'C++', 'SQL', 'React', 'TypeScript', 'Node']
  },
  {
    title: 'Sistemas & ERPs',
    skills: ['Office 365', 'SAP', 'JDE Edwards', 'Bling']
  },
  {
    title: 'Idiomas',
    skills: ['Inglês intermediário', 'Espanhol intermediário']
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
      className={`mx-auto w-full max-w-5xl px-5 ${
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

function ProjectsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector<HTMLElement>('[data-project-card]')
    const amount = card ? card.offsetWidth + 16 : track.clientWidth * 0.85
    track.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[var(--pf-muted)]">
          Deslize para o lado para ver todos →
        </p>
        <div className="hidden shrink-0 gap-2 sm:flex">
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
        {PROJECTS.map((project, i) => (
          <article
            key={project.name}
            data-project-card
            className="pf-rise flex w-[82%] shrink-0 snap-start flex-col rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] p-5 shadow-sm transition hover:shadow-md sm:w-[46%] lg:w-[31.5%]"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div
              aria-hidden
              className="mb-4 h-1.5 w-12 rounded-full"
              style={{ background: project.accent }}
            />
            <h3 className="text-lg font-extrabold tracking-tight">{project.name}</h3>
            <p className="mt-0.5 text-sm font-bold" style={{ color: project.accent }}>
              {project.tagline}
            </p>
            <p className="mt-2.5 line-clamp-4 flex-1 text-sm leading-relaxed text-[var(--pf-muted)]">
              {project.description}
            </p>
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[var(--pf-surface2)] px-2 py-0.5 text-[11px] font-bold text-[var(--pf-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-5 flex gap-2.5">
              <a
                href={project.site}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-lg px-3 py-2 text-center text-sm font-bold text-white shadow transition hover:brightness-110"
                style={{ background: project.accent }}
              >
                Abrir site ↗
              </a>
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-lg border border-[var(--pf-border)] px-3 py-2 text-center text-sm font-bold transition hover:bg-[var(--pf-surface2)]"
              >
                Código ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const { dark, toggle } = useTheme()

  return (
    <div className="min-h-screen bg-[var(--pf-bg)] text-[var(--pf-text)]">
      {/* topo */}
      <header className="sticky top-0 z-10 border-b border-[var(--pf-border)] bg-[var(--pf-bg)]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-3">
          <a href="#inicio" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#118DFF] to-[#2563EB] text-sm font-extrabold text-white shadow">
              GB
            </span>
            <span className="hidden font-extrabold tracking-tight sm:block">
              Guilherme Broggio Sousa
            </span>
            <span className="font-extrabold tracking-tight sm:hidden">Guilherme</span>
          </a>
          <nav className="flex items-center gap-1 text-sm font-semibold sm:gap-2">
            <a
              href="#projetos"
              className="rounded-lg px-3 py-2 text-[var(--pf-muted)] transition hover:bg-[var(--pf-surface2)] hover:text-[var(--pf-text)]"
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
              className="rounded-lg px-3 py-2 text-[var(--pf-muted)] transition hover:bg-[var(--pf-surface2)] hover:text-[var(--pf-text)]"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={toggle}
              aria-label={dark ? 'Usar tema claro' : 'Usar tema escuro'}
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-lg transition hover:bg-[var(--pf-surface2)]"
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
        <div className="relative mx-auto w-full max-w-5xl px-5 pb-8 pt-10 sm:pb-10 sm:pt-14">
          <div className="pf-rise flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#118DFF] to-[#2563EB] text-2xl font-extrabold text-white shadow-lg sm:h-20 sm:w-20 sm:text-3xl">
              GB
            </span>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--pf-accent)]">
                Suzano/SP
              </p>
              <p className="text-sm font-semibold text-[var(--pf-muted)]">
                Em busca de estágio em TI ou Dados
              </p>
            </div>
          </div>

          <h1
            className="pf-rise mt-8 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
            style={{ animationDelay: '60ms' }}
          >
            Guilherme Broggio Sousa
          </h1>
          <p
            className="pf-rise mt-3 text-xl font-bold text-[var(--pf-accent)] sm:text-2xl"
            style={{ animationDelay: '120ms' }}
          >
            Análise e Desenvolvimento de Sistemas
          </p>
          <p
            className="pf-rise mt-5 max-w-2xl text-base leading-relaxed text-[var(--pf-muted)] sm:text-lg"
            style={{ animationDelay: '180ms' }}
          >
            Estudante de Análise e Desenvolvimento de Sistemas (UMC), com experiência em suporte técnico, atendimento, rotinas administrativas e conferência de notas e cargas. Trabalho com dashboards e tratamento de dados em Excel, Power BI e Power Query, e com sistemas como Office 365, SAP, JDE Edwards e Bling.
          </p>

          <div
            className="pf-rise mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="#projetos"
              className="rounded-xl bg-[var(--pf-accent)] px-6 py-3 font-bold text-[var(--pf-on-accent)] shadow transition hover:brightness-110"
            >
              Ver projetos
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] px-6 py-3 font-bold transition hover:bg-[var(--pf-surface2)]"
            >
              GitHub ↗
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] px-6 py-3 font-bold transition hover:bg-[var(--pf-surface2)]"
            >
              {EMAIL}
            </a>
          </div>
        </div>
      </section>

      {/* projetos — logo depois do hero, em carrossel */}
      <Section
        id="projetos"
        title="Projetos"
        subtitle="Sistemas completos, no ar e com código aberto no GitHub. Abra, teste e veja funcionando."
        compact
      >
        <ProjectsCarousel />
      </Section>

      {/* sobre */}
      <Section id="sobre" title="Sobre">
        <div className="pf-rise rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] p-6 shadow-sm sm:p-8">
          <p className="leading-relaxed text-[var(--pf-muted)]">
            Sou estudante de <strong className="text-[var(--pf-text)]">Análise e
            Desenvolvimento de Sistemas na UMC</strong>, com experiência em suporte
            técnico (hardware, software e equipamentos eletrônicos), atendimento,
            rotinas administrativas e conferência de notas e cargas.
          </p>
          <p className="mt-4 leading-relaxed text-[var(--pf-muted)]">
            Trabalho com dashboards e tratamento de dados em Excel, Power BI e
            Power Query, e com sistemas e ERPs como Office 365, SAP, JDE Edwards e
            Bling. Tenho perfil organizado, ágil e com bom controle sob pressão, e
            estou em busca de uma{' '}
            <strong className="text-[var(--pf-text)]">oportunidade de estágio em
            TI ou Dados</strong>.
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
                    className="rounded-full bg-[var(--pf-surface2)] px-3 py-1.5 text-sm font-semibold text-[var(--pf-text)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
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
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              status: 'Cursando',
              title: 'Análise e Desenvolvimento de Sistemas',
              place: 'Universidade de Mogi das Cruzes'
            },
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
              className="pf-rise rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] p-6 shadow-sm"
            >
              <p className="text-sm font-bold uppercase tracking-wide text-[var(--pf-accent)]">
                {item.status}
              </p>
              <h3 className="mt-1 text-lg font-extrabold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-1 text-[var(--pf-muted)]">{item.place}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* rodapé / contato */}
      <footer className="border-t border-[var(--pf-border)]">
        <div className="mx-auto w-full max-w-5xl px-5 py-12 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#118DFF] to-[#2563EB] font-extrabold text-white shadow">
            GB
          </span>
          <h2 className="mt-5 text-2xl font-extrabold tracking-tight">
            Vamos conversar?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[var(--pf-muted)]">
            Estou em busca de estágio em TI ou Dados. Veja meu código e meus projetos no GitHub ou me chame por e-mail.
          </p>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block rounded-xl bg-[var(--pf-accent)] px-6 py-3 font-bold text-[var(--pf-on-accent)] shadow transition hover:brightness-110"
          >
            github.com/Morgadoxss ↗
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="ml-3 mt-6 inline-block rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] px-6 py-3 font-bold transition hover:bg-[var(--pf-surface2)]"
          >
            {EMAIL}
          </a>
          <p className="mt-10 text-sm text-[var(--pf-muted)]">
            Guilherme Broggio Sousa · Suzano/SP
          </p>
        </div>
      </footer>
    </div>
  )
}
