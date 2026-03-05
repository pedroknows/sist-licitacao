
import { useEffect, useMemo, useState } from 'react'

const BRAND_NAME = 'LICITA OS'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Produto', href: '#produto' },
  { label: 'Agentes', href: '#agentes' },
  { label: 'Nichos', href: '#nichos' },
  { label: 'Dashboards', href: '#dashboards' },
  { label: 'Preços', href: '#precos' },
  { label: 'Conteúdo', href: '#conteudo' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Fale Conosco', href: '#contato' },
]

const trustBadges = ['PNCP + fontes públicas', 'LGPD-ready', 'Alertas em minutos', 'Operação com trilha e contexto']

const logos = ['NorteData', 'AtlasGov', 'MedicSupply', 'Amazônia Tech', 'Nova Compras', 'Bravio Consult']

const opportunities = [
  {
    orgao: 'SEMED Manaus',
    cidade: 'Manaus/AM',
    objeto: 'Tablets e licenças educacionais',
    valor: 'R$ 1,28 mi',
    data: '12 mar',
    score: 88,
  },
  {
    orgao: 'SES-AM',
    cidade: 'Manaus/AM',
    objeto: 'Kit hospitalar e monitor multiparâmetro',
    valor: 'R$ 842 mil',
    data: '15 mar',
    score: 81,
  },
  {
    orgao: 'Pref. Parintins',
    cidade: 'Parintins/AM',
    objeto: 'Merenda escolar e logística fluvial',
    valor: 'R$ 516 mil',
    data: '18 mar',
    score: 74,
  },
  {
    orgao: 'IFAM',
    cidade: 'Manaus/AM',
    objeto: 'Suporte de infraestrutura e NOC',
    valor: 'R$ 1,92 mi',
    data: '21 mar',
    score: 92,
  },
]

const floatingNotes = [
  { title: 'Prazo crítico', value: '3 dias', tone: 'orange', offset: 'note-top-left' },
  { title: 'Score do edital', value: '82/100', tone: 'blue', offset: 'note-top-right' },
  { title: 'Alerta entregue', value: '2 min', tone: 'green', offset: 'note-bottom-left' },
]

const problemMetrics = [
  { value: '+12.480', label: 'oportunidades monitoradas por mês' },
  { value: '93%', label: 'menos tempo gasto na triagem manual' },
  { value: '4.2x', label: 'mais previsibilidade no pipeline' },
  { value: 'minutos', label: 'SLA interno para alerta e distribuição' },
]

const timelineSteps = [
  {
    step: '01',
    title: 'IA encontra editais',
    text: 'Busca contínua em PNCP e fontes públicas com filtros por item, região, órgão e faixa de valor.',
  },
  {
    step: '02',
    title: 'IA analisa o edital',
    text: 'Resumo executivo, extração de prazos, exigências, riscos e pontos que merecem revisão humana.',
  },
  {
    step: '03',
    title: 'Checklist nasce pronto',
    text: 'Responsáveis, documentos, dependências e notificações já organizados no fluxo da operação.',
  },
  {
    step: '04',
    title: 'Proposta ganha velocidade',
    text: 'Planilha de itens, templates, pacote documental e orientações para precificação e estratégia.',
  },
  {
    step: '05',
    title: 'CRM acompanha a execução',
    text: 'Do go/no-go ao contrato, com apoio de sessão, histórico e indicadores do time.',
  },
]

const featureGroups = [
  {
    eyebrow: 'Busca e priorização',
    items: [
      {
        title: 'Monitoramento licitatório',
        text: 'Captação estruturada de oportunidades, filtros combinados, indexação por objeto e alertas acionáveis para o time certo.',
        accent: 'blue',
      },
      {
        title: 'Ranking de oportunidades',
        text: 'Score por fit, urgência, risco e probabilidade para sair do volume bruto e focar no que vale esforço.',
        accent: 'green',
      },
      {
        title: 'IA que entende editais',
        text: 'Resumo, extração de prazos, documentos críticos, obrigações e inconsistências com linguagem clara.',
        accent: 'violet',
      },
    ],
  },
  {
    eyebrow: 'Operação licitante',
    items: [
      {
        title: 'Checklist automático e tarefas',
        text: 'Responsáveis, prazos, notificações e dependências sincronizadas com a realidade da equipe.',
        accent: 'orange',
      },
      {
        title: 'Gerador de proposta',
        text: 'Planilha de itens, templates por categoria, pacote zip e memória operacional reaproveitável.',
        accent: 'blue',
      },
      {
        title: 'Acompanhamento da sessão',
        text: 'Alertas, linha do tempo e apoio estratégico para a sessão, sem prometer automações indevidas.',
        accent: 'green',
      },
      {
        title: 'CRM do licitante',
        text: 'Pipeline completo de oportunidade, go/no-go, documentação, proposta, sessão, resultado e contrato.',
        accent: 'violet',
      },
      {
        title: 'Gestão de documentos com validade',
        text: 'Alertas de vencimento, status de conformidade e leitura de “atende edital?” para cada pacote.',
        accent: 'orange',
      },
      {
        title: 'Contratos pós-vitória',
        text: 'Entregas, medições, notas, vigência, aditivos e pendências organizados depois da vitória.',
        accent: 'blue',
      },
      {
        title: 'BI e dashboards',
        text: 'Taxa de vitória, volume, tickets, prazos críticos e visão por órgão, nicho e consultor.',
        accent: 'green',
      },
      {
        title: 'Integrações e segurança',
        text: 'PNCP, fontes públicas, webhooks, Excel/PDF, controle de acesso, logs e criptografia.',
        accent: 'violet',
      },
    ],
  },
]

const alerts = [
  { time: '09:12', title: 'Edital retificado', detail: 'SEMED Manaus alterou prazo de impugnação' },
  { time: '09:27', title: 'Documento vence em 5 dias', detail: 'Certidão estadual vinculada ao Pack Saúde' },
  { time: '10:04', title: 'Score subiu para 91', detail: 'IFAM Infraestrutura: fit técnico e margem revisados' },
  { time: '10:31', title: 'Sessão amanhã às 08:30', detail: 'Checklist operacional liberado para equipe' },
]

const pipelineColumns = [
  { title: 'Oportunidade', count: 42, cards: ['SEMED Tablets', 'SES-AM Monitores', 'IFAM NOC'] },
  { title: 'Go / No-Go', count: 18, cards: ['Parintins Merenda', 'Hemoam Reagentes'] },
  { title: 'Documentos', count: 11, cards: ['CRC atualizado', 'Balanço 2025', 'CAT suporte'] },
  { title: 'Proposta', count: 7, cards: ['Kit hospitalar', 'Cloud híbrida', 'Merenda escolar'] },
  { title: 'Sessão', count: 4, cards: ['IFAM NOC', 'Manaus Tablets'] },
  { title: 'Contrato', count: 3, cards: ['Suporte educacional', 'Alimentação hospitalar'] },
]

const agents = [
  {
    id: 'agente_monitor',
    title: 'agente_monitor',
    text: 'Varre fontes, identifica novas oportunidades e detecta mudanças relevantes antes do time descobrir tarde demais.',
    bullets: ['Busca contínua', 'Retificações e avisos', 'Alertas priorizados'],
    accent: 'blue',
  },
  {
    id: 'agente_edital',
    title: 'agente_edital',
    text: 'Lê edital, organiza requisitos e entrega um mapa objetivo de prazos, documentos e critérios sensíveis.',
    bullets: ['Resumo executivo', 'Extração de dados', 'Riscos e pendências'],
    accent: 'violet',
  },
  {
    id: 'agente_proposta',
    title: 'agente_proposta',
    text: 'Monta checklist, pacote documental e rascunho operacional para a proposta sair com menos retrabalho.',
    bullets: ['Checklist pronto', 'Pacote zip', 'Templates por nicho'],
    accent: 'green',
  },
  {
    id: 'agente_precificacao',
    title: 'agente_precificacao',
    text: 'Sugere faixas de preço e estratégia com base em contexto, risco, histórico e urgência da operação.',
    bullets: ['Faixa sugerida', 'Estratégia por cenário', 'Sinais de margem'],
    accent: 'orange',
  },
  {
    id: 'agente_compliance',
    title: 'agente_compliance',
    text: 'Verifica inconsistências, aponta riscos documentais e recomenda ações antes da sessão e da execução.',
    bullets: ['Conferência cruzada', 'Recomendação de ação', 'Registro de decisões'],
    accent: 'blue',
  },
]

const packs = [
  {
    id: 'ti',
    title: 'Pack TI',
    tabText: 'Software, cloud e infraestrutura',
    subtitle: 'Infraestrutura, software, cloud, suporte e projetos especializados.',
    pain: [
      'Especificações técnicas extensas e dispersas no edital',
      'Composição de proposta com muitos itens e anexos',
      'Dependência de equipe técnica para validar escopo e SLA',
    ],
    examples: ['Licenças Microsoft e segurança', 'Service desk e NOC', 'Cloud e backup', 'Tablets, notebooks e rede'],
    templates: ['Matriz de atendimento técnico', 'Checklist de documentação TI', 'Modelo de proposta de serviços gerenciados'],
    benefits: ['Fit técnico mais claro', 'Memória operacional reutilizável', 'Menos perda por detalhe técnico'],
    accent: 'blue',
  },
  {
    id: 'saude',
    title: 'Pack Saúde',
    tabText: 'Hospitalar, insumos e equipamentos',
    subtitle: 'Medicamentos, insumos, equipamentos e rotinas hospitalares.',
    pain: [
      'Validades, registros e exigências regulatórias sensíveis',
      'Necessidade de conferência rápida de conformidade por item',
      'Alto risco de retrabalho em documentação e especificação',
    ],
    examples: ['Monitores multiparâmetro', 'Kits de curativo', 'Materiais laboratoriais', 'Nutrição enteral'],
    templates: ['Checklist ANVISA e registros', 'Matriz de equivalência de item', 'Roteiro de diligência técnica'],
    benefits: ['Mais controle documental', 'Menos risco de inconsistência', 'Visão rápida do que atende edital'],
    accent: 'green',
  },
  {
    id: 'alimentacao',
    title: 'Pack Abastecimento Alimentar',
    tabText: 'Merenda, cestas e fornecimento recorrente',
    subtitle: 'Merenda, cestas, gêneros alimentícios, logística e fornecimento contínuo.',
    pain: [
      'Itens extensos, sazonalidade e composição de lotes',
      'Cronogramas de entrega e capacidade logística desafiadores',
      'Análise de margem por região, rota e prazo de abastecimento',
    ],
    examples: ['Merenda escolar', 'Cestas básicas', 'Proteínas e congelados', 'Distribuição para unidades remotas'],
    templates: ['Planilha de composição logística', 'Checklist de capacidade operacional', 'Modelo de proposta por lote'],
    benefits: ['Precificação mais segura', 'Checklist alinhado à operação', 'Pipeline por contrato e entrega'],
    accent: 'orange',
  },
]

const dashboardStats = [
  { label: 'Taxa de vitória', value: '28%', delta: '+6 pts no trimestre' },
  { label: 'Prazos críticos cobertos', value: '96%', delta: 'alertas distribuídos em minutos' },
  { label: 'Ticket médio monitorado', value: 'R$ 684 mil', delta: 'com corte por nicho e região' },
]

const monthlyBars = [46, 58, 63, 55, 68, 74, 79, 71]
const winRatePoints = [24, 29, 31, 35, 34, 38, 41]
const topOrgaos = [
  { name: 'SEMED Manaus', value: '18%' },
  { name: 'SES-AM', value: '14%' },
  { name: 'IFAM', value: '11%' },
  { name: 'Prefeituras AM', value: '9%' },
]

const compatibilityCards = [
  {
    title: 'Para empresas licitantes',
    text: 'Organize captação, documentação, proposta, sessão e pós-vitória em um fluxo contínuo e auditável.',
    bullets: ['Time comercial + operação em uma visão', 'Responsáveis claros por etapa', 'Histórico por cliente, órgão e contrato'],
  },
  {
    title: 'Para consultorias',
    text: 'Atenda múltiplos clientes sem perder contexto, SLA ou memória operacional entre nichos e editais.',
    bullets: ['Workspaces por cliente', 'Templates compartilháveis', 'Relatórios executivos para prestação de contas'],
  },
]

const pricing = [
  {
    title: 'Start',
    monthly: 'R$ 490',
    yearly: 'R$ 390',
    description: 'Para empresas começando a organizar monitoramento e triagem.',
    bullets: ['1 operação', 'Busca e alertas', 'IA edital essencial', 'Checklist e documentos'],
    featured: false,
  },
  {
    title: 'Pro',
    monthly: 'R$ 1.290',
    yearly: 'R$ 1.050',
    description: 'Para times que precisam ganhar velocidade com CRM e agentes.',
    bullets: ['3 operações', 'CRM completo', 'Agentes operacionais', 'Dashboard gerencial', 'Templates por nicho'],
    featured: true,
  },
  {
    title: 'Enterprise',
    monthly: 'Sob consulta',
    yearly: 'Sob consulta',
    description: 'Para grupos, consultorias e fluxos avançados com integração.',
    bullets: ['Multiunidade', 'Permissões avançadas', 'Integrações e webhooks', 'Suporte de implantação', 'Automação avançada sob avaliação'],
    featured: false,
  },
]

const testimonials = [
  {
    quote: 'Antes o time se perdia em planilhas, grupos e edital espalhado. Hoje a decisão de perseguir ou não uma oportunidade sai muito mais cedo.',
    name: 'Marina Albuquerque',
    role: 'Diretora Comercial, integradora de TI',
  },
  {
    quote: 'O diferencial não é só achar licitação. É transformar edital em ação com responsável, prazo e histórico sem virar caos.',
    name: 'Carlos Nogueira',
    role: 'Sócio, consultoria licitante no Amazonas',
  },
  {
    quote: 'Para Saúde, a leitura de requisitos e documentos reduziu bastante o retrabalho da equipe técnica e do administrativo.',
    name: 'Rafaela Menezes',
    role: 'Gerente de Operações, distribuidora hospitalar',
  },
  {
    quote: 'A visão de contrato e pós-vitória fechou uma lacuna importante. Não faz sentido ganhar e depois voltar para o improviso.',
    name: 'Diego Pires',
    role: 'Head de Licitações, fornecedora de alimentação',
  },
]

const faqs = [
  {
    question: 'O sistema dá lances automaticamente?',
    answer:
      'Não como padrão. A proposta da plataforma é apoiar estratégia, alertas, leitura de contexto e operação da sessão. Qualquer automação avançada depende de avaliação jurídica, técnica e contratual no plano enterprise.',
  },
  {
    question: 'Quais fontes de dados são monitoradas?',
    answer:
      'A base inclui PNCP e outras fontes públicas compatíveis com o seu processo. O desenho final depende do escopo contratado e das rotinas do cliente.',
  },
  {
    question: 'Serve para empresa e para consultoria?',
    answer:
      'Sim. A estrutura suporta operação interna e atendimento multi-cliente com templates, workspaces e relatórios separados.',
  },
  {
    question: 'A IA substitui revisão humana do edital?',
    answer:
      'Não. A IA acelera leitura, destaca risco e estrutura a operação. A decisão final continua com a equipe responsável.',
  },
  {
    question: 'Consigo exportar dados?',
    answer:
      'Sim. A plataforma pode exportar relatórios, planilhas e PDFs, além de acionar webhooks em fluxos compatíveis.',
  },
]

const posts = [
  {
    title: 'Como ler edital em 10 min sem perder o que importa',
    tag: 'Guia prático',
    excerpt: 'Um método objetivo para extrair prazo, requisito crítico, risco e próximos passos logo na primeira leitura.',
  },
  {
    title: 'Checklist essencial na Lei 14.133 para operação licitante',
    tag: 'Compliance',
    excerpt: 'Os pontos que mais geram ruído operacional e como estruturar conferência sem depender de memória individual.',
  },
  {
    title: 'Quando vale dizer não para uma oportunidade pública',
    tag: 'Estratégia',
    excerpt: 'Critérios de go/no-go para preservar margem, foco comercial e capacidade operacional do time.',
  },
]

const footerGroups = [
  {
    title: 'Produto',
    links: ['Busca de licitações', 'IA edital', 'CRM', 'Dashboards'],
  },
  {
    title: 'Recursos',
    links: ['Conteúdo', 'FAQ', 'Preços', 'Agendar demo'],
  },
  {
    title: 'Empresa',
    links: ['Sobre nós', 'Política de privacidade', 'Termos de uso', 'Contato'],
  },
]

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [billingMode, setBillingMode] = useState('monthly')
  const [activePack, setActivePack] = useState(packs[0].id)
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.16 },
    )

    elements.forEach((element) => {
      const delay = element.getAttribute('data-delay')
      if (delay) {
        element.style.transitionDelay = `${delay}ms`
      }
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleClose = () => setIsMenuOpen(false)
    window.addEventListener('resize', handleClose)
    return () => window.removeEventListener('resize', handleClose)
  }, [])

  const selectedPack = useMemo(
    () => packs.find((pack) => pack.id === activePack) ?? packs[0],
    [activePack],
  )

  return (
    <div className="page-shell">
      <BackgroundScene />

      <header className="site-header">
        <nav className="navbar container" aria-label="principal">
          <a href="#home" className="brand-mark" aria-label={`Ir para o início de ${BRAND_NAME}`}>
            <span className="brand-mark__icon">LO</span>
            <span className="brand-mark__text">{BRAND_NAME}</span>
          </a>

          <div className={`nav-links ${isMenuOpen ? 'is-open' : ''}`} id="menu-mobile">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <a className="button button--ghost button--small hide-mobile" href="#como-funciona">
              Ver fluxo
            </a>
            <a className="button button--primary button--small" href="#contato">
              Agendar demo
            </a>
            <button
              type="button"
              className={`menu-toggle ${isMenuOpen ? 'is-active' : ''}`}
              aria-expanded={isMenuOpen}
              aria-controls="menu-mobile"
              aria-label="Abrir menu"
              onClick={() => setIsMenuOpen((state) => !state)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section container">
          <div className="hero-copy reveal">
            <span className="eyebrow-pill">Monitoramento licitatório + IA + CRM + Agentes</span>
            <h1>Monitoramento, análise de edital e operação licitante em uma única plataforma.</h1>
            <p className="hero-lead">
              O {BRAND_NAME} centraliza captação, leitura técnica do edital, checklist, proposta, sessão e contrato em um único fluxo.
              Reduza triagem manual, ganhe previsibilidade operacional e acompanhe cada etapa com contexto.
            </p>

            <div className="hero-actions">
              <a className="button button--primary" href="#contato">
                Agendar demo
                <ArrowIcon />
              </a>
              <a className="button button--ghost" href="#como-funciona">
                Ver como funciona
              </a>
            </div>

            <div className="trust-badges" role="list" aria-label="indicadores de confiança">
              {trustBadges.map((badge) => (
                <span key={badge} role="listitem" className="trust-chip">
                  <SparkIcon />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual reveal" data-delay="120">
            {floatingNotes.map((note) => (
              <div key={note.title} className={`floating-note ${note.offset} ${note.tone}`}>
                <span>{note.title}</span>
                <strong>{note.value}</strong>
              </div>
            ))}
            <HeroMockup />
          </div>
        </section>

        <section className="logo-strip section container reveal" aria-label="marcas que operam com o fluxo de licitações">
          <p className="muted-label">Estruturado para times que vendem ao setor público sem improviso</p>
          <div className="logo-grid">
            {logos.map((logo) => (
              <div key={logo} className="logo-pill">
                {logo}
              </div>
            ))}
          </div>
        </section>

        <section className="problem section container">
          <div className="section-heading reveal">
            <span className="section-kicker">O problema</span>
            <h2>Licitação não se perde só por preço. Perde-se por atraso, ruído operacional e falta de contexto.</h2>
            <p>
              Edital espalhado, documento vencendo, decisão tardia de go/no-go, planilha paralela e sessão sem preparação suficiente.
              O custo disso aparece em margem, foco e previsibilidade do comercial.
            </p>
          </div>

          <div className="problem-grid">
            <article className="story-card reveal">
              <span className="story-card__badge">Cenário comum</span>
              <h3>Quando a triagem depende de memória, a equipe trabalha no volume e decide tarde.</h3>
              <p>
                O time encontra a oportunidade, mas a leitura do edital demora. A documentação corre em paralelo, a precificação chega perto do prazo e a sessão vira
                reação. O {BRAND_NAME} troca esse improviso por uma linha operacional contínua.
              </p>
            </article>
            <div className="metrics-panel reveal" data-delay="120">
              {problemMetrics.map((metric) => (
                <div key={metric.label} className="metric-card">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="como-funciona" className="workflow section container">
          <div className="section-heading reveal">
            <span className="section-kicker">Como funciona</span>
            <h2>Uma operação em cinco movimentos claros, do edital ao contrato.</h2>
            <p>
              O fluxo do produto foi desenhado para reduzir troca de contexto entre comercial, analista, documental, precificação e pós-venda.
            </p>
          </div>

          <div className="timeline reveal">
            {timelineSteps.map((item, index) => (
              <article key={item.step} className="timeline-item" style={{ '--delay': `${index * 0.1}s` }}>
                <span className="timeline-step">{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="produto" className="product section container">
          <div className="section-heading reveal">
            <span className="section-kicker">Produto</span>
            <h2>Módulos conectados para a rotina inteira do licitante.</h2>
            <p>
              Cada módulo resolve uma fricção real e conversa com o restante da operação. Nada de ferramenta isolada que gera mais retrabalho depois.
            </p>
          </div>

          {featureGroups.map((group) => (
            <div key={group.eyebrow} className="feature-group reveal">
              <div className="feature-group__header">
                <span className="eyebrow-pill eyebrow-pill--soft">{group.eyebrow}</span>
              </div>
              <div className="feature-grid">
                {group.items.map((feature) => (
                  <article key={feature.title} className={`feature-card accent-${feature.accent}`}>
                    <div className="feature-card__glow" aria-hidden="true" />
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="showcase section container">
          <div className="showcase-grid">
            <article className="showcase-copy reveal">
              <span className="section-kicker">Fluxo operacional</span>
              <h2>Pipeline CRM com sensação de operação viva, e não de board vazio.</h2>
              <p>
                Oportunidade entra com score, a decisão de go/no-go fica registrada, documentos viram tarefas e a proposta avança com contexto. Tudo com histórico por órgão,
                cliente, nicho e responsável.
              </p>
              <ul className="bullet-list">
                <li>Pipeline completo: oportunidade ? go/no-go ? doc ? proposta ? sessão ? resultado ? contrato</li>
                <li>Linha do tempo da sessão com alertas, timestamps e observações</li>
                <li>Controle de documentos com validade e leitura de aderência ao edital</li>
              </ul>
            </article>
            <div className="showcase-visual reveal" data-delay="120">
              <PipelineMockup />
            </div>
          </div>
        </section>

        <section id="agentes" className="agents section container">
          <div className="section-heading reveal">
            <span className="section-kicker">Agentes</span>
            <h2>Especialistas digitais para tirar fricção de cada etapa crítica.</h2>
            <p>
              Os agentes trabalham como uma camada de apoio operacional. Eles priorizam, organizam, sugerem e alertam. A decisão final continua com o seu time.
            </p>
          </div>

          <div className="agents-grid">
            {agents.map((agent, index) => (
              <article key={agent.id} className={`agent-card accent-${agent.accent} reveal`} data-delay={index * 60}>
                <div className="agent-card__head">
                  <span className="agent-code">{agent.title}</span>
                  <span className="agent-pill">IA operacional</span>
                </div>
                <p>{agent.text}</p>
                <ul className="bullet-list bullet-list--compact">
                  {agent.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="showcase section container">
          <div className="showcase-grid showcase-grid--reverse">
            <div className="showcase-visual reveal">
              <ChecklistMockup />
            </div>
            <article className="showcase-copy reveal" data-delay="120">
              <span className="section-kicker">Documentos e proposta</span>
              <h2>Menos retrabalho documental. Mais velocidade para montar o pacote certo.</h2>
              <p>
                O edital vira checklist. O checklist vira fluxo com responsável, prazo e criticidade. A proposta nasce com templates, planilha de itens e organização suficiente
                para não depender de última hora.
              </p>
              <ul className="bullet-list">
                <li>Alertas de vencimento e lacunas documentais</li>
                <li>Templates por nicho para proposta, diligência e memória técnica</li>
                <li>Pacote zip e exportações em Excel/PDF</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="compatibility section container">
          <div className="section-heading reveal">
            <span className="section-kicker">Compatível com o seu processo</span>
            <h2>Funciona para empresa operando internamente e para consultoria atendendo múltiplos clientes.</h2>
          </div>

          <div className="compatibility-grid">
            {compatibilityCards.map((card, index) => (
              <article key={card.title} className="compatibility-card reveal" data-delay={index * 80}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <ul className="bullet-list bullet-list--compact">
                  {card.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="nichos" className="packs section container">
          <div className="section-heading reveal">
            <span className="section-kicker">Nichos</span>
            <h2>Packs prontos para acelerar operação em categorias com dinâmica própria.</h2>
            <p>
              Cada pack combina dores típicas, exemplos de itens, templates e benefícios para reduzir setup inicial e dar contexto à IA desde o começo.
            </p>
          </div>

          <div className="pack-switch reveal" role="tablist" aria-label="packs de nicho">
            {packs.map((pack) => (
              <button
                key={pack.id}
                type="button"
                className={`pack-tab ${activePack === pack.id ? 'is-active' : ''}`}
                role="tab"
                aria-selected={activePack === pack.id}
                aria-controls={`pack-panel-${pack.id}`}
                id={`pack-tab-${pack.id}`}
                onClick={() => setActivePack(pack.id)}
              >
                <span className="pack-tab__title">{pack.title}</span>
                <span className="pack-tab__text">{pack.tabText}</span>
              </button>
            ))}
          </div>

          <div
            id={`pack-panel-${selectedPack.id}`}
            className={`pack-panel accent-${selectedPack.accent} reveal`}
            role="tabpanel"
            aria-labelledby={`pack-tab-${selectedPack.id}`}
          >
            <div className="pack-copy">
              <span className="eyebrow-pill eyebrow-pill--soft">{selectedPack.subtitle}</span>
              <h3>{selectedPack.title}</h3>
              <div className="pack-columns">
                <div>
                  <h4>Dores comuns</h4>
                  <ul className="bullet-list bullet-list--compact">
                    {selectedPack.pain.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Exemplos de itens/serviços</h4>
                  <ul className="chip-list">
                    {selectedPack.examples.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Templates inclusos</h4>
                  <ul className="bullet-list bullet-list--compact">
                    {selectedPack.templates.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Benefícios</h4>
                  <ul className="bullet-list bullet-list--compact">
                    {selectedPack.benefits.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="pack-visual">
              <PackMockup pack={selectedPack} />
            </div>
          </div>
        </section>

        <section id="dashboards" className="dashboard section container">
          <div className="section-heading reveal">
            <span className="section-kicker">Dashboards e métricas</span>
            <h2>Visão gerencial para captação, taxa de vitória, volume e prazos críticos.</h2>
            <p>
              O comercial deixa de operar no escuro. A gestão acompanha concentração por órgão, carga do pipeline, desempenho por nicho e etapas com gargalo.
            </p>
          </div>

          <div className="dashboard-grid">
            <div className="dashboard-visual reveal">
              <DashboardMockup />
            </div>
            <div className="dashboard-side reveal" data-delay="120">
              {dashboardStats.map((item) => (
                <article key={item.label} className="stat-card">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                  <p>{item.delta}</p>
                </article>
              ))}
              <article className="stat-card stat-card--list">
                <span>Top órgãos monitorados</span>
                <ul>
                  {topOrgaos.map((orgao) => (
                    <li key={orgao.name}>
                      <span>{orgao.name}</span>
                      <strong>{orgao.value}</strong>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="precos" className="pricing section container">
          <div className="section-heading reveal">
            <span className="section-kicker">Preços</span>
            <h2>Planos pensados para sair do improviso e escalar a operação com método.</h2>
          </div>

          <div className="billing-toggle reveal" role="group" aria-label="alternar cobrança">
            <button type="button" className={billingMode === 'monthly' ? 'is-active' : ''} onClick={() => setBillingMode('monthly')}>
              Mensal
            </button>
            <button type="button" className={billingMode === 'yearly' ? 'is-active' : ''} onClick={() => setBillingMode('yearly')}>
              Anual
            </button>
          </div>

          <div className="pricing-grid">
            {pricing.map((plan, index) => (
              <article key={plan.title} className={`pricing-card ${plan.featured ? 'is-featured' : ''} reveal`} data-delay={index * 80}>
                <div className="pricing-card__top">
                  <span className="pricing-label">{plan.title}</span>
                  {plan.featured ? <span className="pricing-badge">Mais escolhido</span> : null}
                </div>
                <strong>{billingMode === 'monthly' ? plan.monthly : plan.yearly}</strong>
                <p>{billingMode === 'yearly' && plan.title !== 'Enterprise' ? 'por mês no anual' : plan.description}</p>
                <ul className="bullet-list bullet-list--compact">
                  {plan.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <a href="#contato" className={`button ${plan.featured ? 'button--primary' : 'button--ghost'}`}>
                  Falar com time
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="testimonials section container">
          <div className="section-heading reveal">
            <span className="section-kicker">Depoimentos</span>
            <h2>Relatos plausíveis de quem já estruturou a rotina de licitações.</h2>
          </div>

          <div className="testimonial-grid">
            {testimonials.map((testimonial, index) => (
              <article key={testimonial.name} className="testimonial-card reveal" data-delay={index * 60}>
                <p>“{testimonial.quote}”</p>
                <div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="faq section container">
          <div className="section-heading reveal">
            <span className="section-kicker">FAQ</span>
            <h2>Dúvidas frequentes antes de avaliar uma demo.</h2>
          </div>

          <div className="faq-list reveal">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              return (
                <article key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : index)} aria-expanded={isOpen}>
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '-' : '+'}
                    </span>
                  </button>
                  <div className="faq-answer" hidden={!isOpen}>
                    <p>{item.answer}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="conteudo" className="content section container">
          <div className="section-heading reveal">
            <span className="section-kicker">Conteúdo</span>
            <h2>Guias, checklists e opinião prática para quem vende ao setor público.</h2>
          </div>

          <div className="content-grid">
            {posts.map((post, index) => (
              <article key={post.title} className="content-card reveal" data-delay={index * 80}>
                <span className="content-tag">{post.tag}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href="#contato">
                  Ler mais
                  <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="sobre" className="about section container">
          <div className="about-grid">
            <article className="about-copy reveal">
              <span className="section-kicker">Sobre nós</span>
              <h2>Produto desenhado com foco operacional, visão regional e ambição nacional.</h2>
              <p>
                O {BRAND_NAME} nasce com atenção especial à realidade de Manaus e do Amazonas: distâncias logísticas, rotina de consultorias regionais, volume documental e a
                necessidade de decidir rápido sem perder controle.
              </p>
              <p>
                Nossa missão é tornar o processo licitante menos reativo e mais previsível, conectando inteligência, processo e execução em uma única camada de software.
              </p>
            </article>
            <article className="about-card reveal" data-delay="120">
              <span className="eyebrow-pill eyebrow-pill--soft">Manaus / AM</span>
              <h3>Missão, visão e recorte</h3>
              <ul className="bullet-list">
                <li>Missão: reduzir ruído operacional e acelerar decisões de licitação com contexto.</li>
                <li>Visão: construir a plataforma de referência para times licitantes no Brasil.</li>
                <li>Foco inicial: pilotos com empresas e consultorias do Amazonas e da Região Norte.</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="contato" className="contact section container">
          <div className="contact-grid">
            <article className="contact-copy reveal">
              <span className="section-kicker">Fale conosco</span>
              <h2>Agende uma conversa e veja o fluxo aplicado ao seu processo.</h2>
              <p>
                Compartilhe seu cenário. Podemos demonstrar monitoramento, leitura de edital, documentos, CRM e packs por nicho no contexto da sua operação.
              </p>
              <div className="contact-points">
                <div>
                  <span>E-mail</span>
                  <strong>contato@licitaos.com.br</strong>
                </div>
                <div>
                  <span>Atendimento</span>
                  <strong>Seg a Sex, 08h às 18h</strong>
                </div>
              </div>
              <a className="button button--primary" href="https://wa.me/5592999999999" target="_blank" rel="noreferrer">
                Falar no WhatsApp
              </a>
            </article>

            <form className="contact-form reveal" data-delay="120" onSubmit={(event) => event.preventDefault()}>
              <label>
                Nome
                <input type="text" name="name" placeholder="Seu nome" aria-label="Nome" />
              </label>
              <label>
                E-mail
                <input type="email" name="email" placeholder="voce@empresa.com" aria-label="E-mail" />
              </label>
              <label>
                Empresa
                <input type="text" name="company" placeholder="Nome da empresa" aria-label="Empresa" />
              </label>
              <label>
                Telefone
                <input type="tel" name="phone" placeholder="(92) 99999-9999" aria-label="Telefone" />
              </label>
              <label className="full-width">
                Mensagem
                <textarea name="message" rows="4" placeholder="Conte rapidamente sua operação atual" aria-label="Mensagem" />
              </label>
              <button type="submit" className="button button--primary full-width">
                Solicitar contato
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer section">
        <div className="container footer-grid">
          <div>
            <a href="#home" className="brand-mark brand-mark--footer">
              <span className="brand-mark__icon">LO</span>
              <span className="brand-mark__text">{BRAND_NAME}</span>
            </a>
            <p>
              Inteligência para licitações públicas com busca, IA, CRM e agentes para operação comercial e documental.
            </p>
            <span className="footer-address">Av. Exemplo, 1450, Adrianópolis, Manaus/AM</span>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#contato">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="container footer-base">
          <span>© 2026 {BRAND_NAME}. Todos os direitos reservados.</span>
          <div>
            <a href="#contato">LinkedIn</a>
            <a href="#contato">Instagram</a>
            <a href="#contato">WhatsApp</a>
          </div>
        </div>
      </footer>

    </div>
  )
}

function BackgroundScene() {
  return (
    <div className="background-scene" aria-hidden="true">
      <div className="blob blob-one" />
      <div className="blob blob-two" />
      <div className="blob blob-three" />
      <div className="grid-overlay" />
      <div className="noise-overlay" />
    </div>
  )
}

function HeroMockup() {
  return (
    <div className="hero-mockup glass-card">
      <div className="hero-depth-card hero-depth-card--left" aria-hidden="true">
        <div className="hero-depth-card__rail">
          <span />
          <span />
          <span />
        </div>
        <div className="hero-depth-card__chart">
          <BarSequence values={[54, 66, 62, 74, 71, 78]} />
        </div>
      </div>
      <div className="hero-depth-card hero-depth-card--right" aria-hidden="true">
        <div className="hero-depth-card__badge">Mapa de risco</div>
        <div className="hero-depth-card__line">
          <LineSequence values={[18, 26, 24, 31, 36, 34]} compact />
        </div>
      </div>
      <div className="browser-top">
        <span />
        <span />
        <span />
      </div>
      <div className="hero-mockup__body">
        <div className="hero-mainpanel">
          <div className="panel-row panel-row--space-between">
            <div>
              <span className="muted-label">Oportunidades priorizadas</span>
              <h3>Central de monitoramento</h3>
            </div>
            <div className="mini-pills">
              <span>PNCP</span>
              <span>Filtros avançados</span>
              <span>IA ativa</span>
            </div>
          </div>
          <div className="hero-boards">
            <div className="hero-primary-column">
              <div className="score-strip">
                <article>
                  <span>Fit médio</span>
                  <strong>81%</strong>
                </article>
                <article>
                  <span>Urgência alta</span>
                  <strong>14</strong>
                </article>
                <article>
                  <span>Riscos críticos</span>
                  <strong>3</strong>
                </article>
              </div>
              <div className="table-card">
                <div className="table-head">
                  <span>Órgão</span>
                  <span>Cidade</span>
                  <span>Objeto</span>
                  <span>Valor</span>
                  <span>Data</span>
                  <span>Score</span>
                </div>
                {opportunities.map((item) => (
                  <div key={item.objeto} className="table-row">
                    <span>{item.orgao}</span>
                    <span>{item.cidade}</span>
                    <span>{item.objeto}</span>
                    <span>{item.valor}</span>
                    <span>{item.data}</span>
                    <span>
                      <ScorePill value={item.score} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-sidecolumn">
              <div className="line-card line-card--hero">
                <div className="line-card__header">
                  <span>Volume monitorado</span>
                  <strong>Últimos 8 meses</strong>
                </div>
                <BarSequence values={monthlyBars} />
              </div>
              <div className="session-card">
                <div className="line-card__header">
                  <span>Sessões críticas</span>
                  <strong>Hoje</strong>
                </div>
                <div className="session-card__list">
                  <div>
                    <small>08:30</small>
                    <strong>IFAM NOC</strong>
                  </div>
                  <div>
                    <small>11:00</small>
                    <strong>SES-AM Kit hospitalar</strong>
                  </div>
                  <div>
                    <small>14:15</small>
                    <strong>SEMED Tablets</strong>
                  </div>
                </div>
                <div className="session-card__line">
                  <LineSequence values={[22, 28, 31, 29, 36, 41]} compact />
                </div>
              </div>
              <div className="alerts-card">
                <div className="line-card__header">
                  <span>Alertas recentes</span>
                  <strong>Tempo real</strong>
                </div>
                <ul>
                  {alerts.slice(0, 3).map((item) => (
                    <li key={item.time + item.title}>
                      <span>{item.time}</span>
                      <div>
                        <strong>{item.title}</strong>
                        <p>{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PipelineMockup() {
  return (
    <div className="pipeline-mockup glass-card">
      <div className="mockup-header">
        <div>
          <span className="muted-label">CRM do licitante</span>
          <h3>Pipeline de operação</h3>
        </div>
        <span className="eyebrow-pill eyebrow-pill--soft">42 oportunidades vivas</span>
      </div>
      <div className="pipeline-columns">
        {pipelineColumns.map((column) => (
          <div key={column.title} className="pipeline-column">
            <div className="pipeline-column__head">
              <strong>{column.title}</strong>
              <span>{column.count}</span>
            </div>
            {column.cards.map((card) => (
              <div key={card} className="pipeline-ticket">
                <span>{card}</span>
                <small>Atualizado agora</small>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function ChecklistMockup() {
  return (
    <div className="checklist-mockup glass-card">
      <div className="mockup-header">
        <div>
          <span className="muted-label">IA edital + checklist</span>
          <h3>Leitura pronta para agir</h3>
        </div>
        <ScorePill value={91} />
      </div>
      <div className="checklist-layout">
        <div className="summary-panel">
          <h4>Resumo do edital</h4>
          <p>Pregão eletrônico para suporte de infraestrutura, licenças e operação NOC com vigência de 12 meses.</p>
          <div className="summary-tags">
            <span>Prazo: 21 mar</span>
            <span>Critério: menor preço</span>
            <span>Risco: qualificação técnica</span>
          </div>
        </div>
        <div className="task-panel">
          <h4>Checklist automático</h4>
          <ul>
            <li>
              <input type="checkbox" checked readOnly aria-label="balanço patrimonial" />
              <span>Balanço patrimonial anexado</span>
              <small>Financeiro</small>
            </li>
            <li>
              <input type="checkbox" checked readOnly aria-label="declaração de suporte" />
              <span>Declaração de suporte 24x7</span>
              <small>Time técnico</small>
            </li>
            <li>
              <input type="checkbox" readOnly aria-label="cat comprovada" />
              <span>CAT comprovando operação semelhante</span>
              <small>Documental</small>
            </li>
            <li>
              <input type="checkbox" readOnly aria-label="planilha final" />
              <span>Planilha final de itens e margem</span>
              <small>Precificação</small>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function DashboardMockup() {
  return (
    <div className="dashboard-mockup glass-card">
      <div className="mockup-header">
        <div>
          <span className="muted-label">BI licitante</span>
          <h3>Volume, vitória e concentração</h3>
        </div>
        <span className="eyebrow-pill eyebrow-pill--soft">Atualizado há 2 min</span>
      </div>
      <div className="dashboard-panels">
        <div className="chart-card chart-card--bars">
          <div className="line-card__header">
            <span>Volume por mês</span>
            <strong>R$ 5,4 mi mapeados</strong>
          </div>
          <BarSequence values={monthlyBars} large />
        </div>
        <div className="chart-card chart-card--line">
          <div className="line-card__header">
            <span>Taxa de vitória</span>
            <strong>Tendência positiva</strong>
          </div>
          <LineSequence values={winRatePoints} />
        </div>
        <div className="chart-card chart-card--donut">
          <div className="line-card__header">
            <span>Mix por nicho</span>
            <strong>TI 46% | Saúde 31%</strong>
          </div>
          <div className="donut-wrap">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="40" fill="none" stroke="#dce8ff" strokeWidth="16" />
              <circle cx="60" cy="60" r="40" fill="none" stroke="#2563eb" strokeWidth="16" strokeDasharray="126 251" strokeLinecap="round" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="40" fill="none" stroke="#14b8a6" strokeWidth="16" strokeDasharray="74 251" strokeDashoffset="-134" strokeLinecap="round" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="40" fill="none" stroke="#f97316" strokeWidth="16" strokeDasharray="51 251" strokeDashoffset="-214" strokeLinecap="round" transform="rotate(-90 60 60)" />
            </svg>
            <div>
              <span>Top nichos ativos</span>
              <strong>3 packs em operação</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PackMockup({ pack }) {
  return (
    <div className="pack-mockup glass-card">
      <div className="mockup-header">
        <div>
          <span className="muted-label">{pack.title}</span>
          <h3>Kit operacional do nicho</h3>
        </div>
        <span className="pack-score">Templates incluídos</span>
      </div>
      <div className="pack-mockup__grid">
        <div className="pack-summary-card">
          <span>Itens mais recorrentes</span>
          <ul>
            {pack.examples.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="pack-summary-card">
          <span>Rotina sugerida</span>
          <ul>
            {pack.templates.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="pack-heatmap">
          {[72, 88, 64, 93, 81, 69, 77, 84, 59].map((value, index) => (
            <span key={String(value) + index} style={{ '--intensity': value / 100 }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function BarSequence({ values, large = false }) {
  return (
    <div className={`bar-sequence ${large ? 'bar-sequence--large' : ''}`} aria-hidden="true">
      {values.map((value, index) => (
        <span key={String(value) + index} style={{ '--value': value / 100, '--index': index }} />
      ))}
    </div>
  )
}

function LineSequence({ values, compact = false }) {
  const points = values
    .map((value, index) => {
      const x = index * 46 + 6
      const y = 88 - value
      return `${x},${y}`
    })
    .join(' ')

  return (
    <svg className={`line-sequence ${compact ? 'line-sequence--compact' : ''}`} viewBox="0 0 300 110" aria-hidden="true">
      <defs>
        <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <polyline fill="none" stroke="url(#lineGradient)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" points={points} />
      {values.map((value, index) => {
        const x = index * 46 + 6
        const y = 88 - value
        return <circle key={String(value) + index} cx={x} cy={y} r="4" fill="#ffffff" stroke="#2563eb" strokeWidth="3" />
      })}
    </svg>
  )
}

function ScorePill({ value }) {
  const tone = value >= 85 ? 'is-hot' : value >= 75 ? 'is-warm' : 'is-neutral'
  return <span className={`score-pill ${tone}`}>{value}</span>
}

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13 6L19 12L13 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SparkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="currentColor" />
    </svg>
  )
}

export default App

