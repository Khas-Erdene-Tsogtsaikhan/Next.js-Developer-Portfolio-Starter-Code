import { resumePortfolio } from '../data/resumePortfolio.js'

export const KHAS_OS_PROMPTS = [
  'Show SkyPilot PR work',
  'Why should we interview Khas?',
  'Summarize AI infrastructure experience',
  'Best project for backend role',
  'What has Khas shipped?',
  'Explain PrimitiveBench',
  'Explain NutrioMN growth',
]

const stopWords = new Set(['a', 'about', 'and', 'are', 'erdene', 'for', 'how', 'i', 'in', 'is', 'khas', 'me', 'my', 'of', 'on', 'or', 'the', 'to', 'what', 'why', 'with'])
const expansions = {
  agent: ['agentic', 'langgraph', 'langchain', 'tool', 'orchestration'],
  agents: ['agentic', 'langgraph', 'langchain', 'tool', 'orchestration'],
  llmops: ['evaluation', 'eval', 'tracing', 'observability', 'deployment', 'structured'],
  rag: ['retrieval', 'vector', 'grounding', 'chroma'],
  vision: ['vlm', 'multimodal', 'image', 'recognition'],
  infrastructure: ['distributed', 'multicloud', 'kubernetes', 'skypilot', 'backend', 'gpu'],
  distributed: ['orchestration', 'multicloud', 'kubernetes', 'skypilot', 'backend'],
  skypilot: ['riselab', 'multicloud', 'orchestration', 'linux', 'distributed'],
  founder: ['startup', 'operator', 'revenue', 'funding', 'users'],
  hire: ['role', 'fit', 'engineering', 'operator', 'impact'],
}

function tokenize(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9+.$-]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !stopWords.has(token))
}

function expandedTokens(query) {
  const tokens = tokenize(query)
  return [...new Set(tokens.flatMap((token) => [token, ...(expansions[token] || [])]))]
}

const projectDocuments = resumePortfolio.projects.map((project) => ({
  id: project.slug,
  title: project.title,
  href: `/projects/${project.slug}`,
  label: `${project.title} case study`,
  tags: [project.type, project.role, ...project.stack].join(' '),
  body: [project.description, project.problem, project.built, project.impact, project.learned, ...(project.evidenceTemplates || []).flatMap((item) => [item.title, item.description, item.status]), project.research?.title, project.research?.summary, project.research?.limitations].filter(Boolean).join(' '),
  excerpt: `${project.description} ${project.impact}`,
}))

const experienceDocuments = resumePortfolio.experience.map((item) => ({
  id: `${item.company}-${item.role}`,
  title: item.company,
  href: '/#experience',
  label: 'Experience timeline',
  tags: `${item.role} ${item.tech.join(' ')}`,
  body: item.detail,
  excerpt: `${item.role} at ${item.company}: ${item.detail}`,
}))

const skillDocuments = resumePortfolio.skills.map((group) => ({
  id: group.group,
  title: group.group,
  href: '/#skills',
  label: 'Technical stack',
  tags: group.items.join(' '),
  body: `${group.group}: ${group.items.join(', ')}`,
  excerpt: `${group.group}: ${group.items.join(', ')}.`,
}))

const profileDocuments = [
  {
    id: 'profile',
    title: 'Founder-engineer profile',
    href: '/#resume',
    label: 'Founder profile',
    tags: 'Berkeley EECS founder operator startup business AI infrastructure distributed systems LLMOps role fit',
    body: `${resumePortfolio.intro} Khas is a Berkeley EECS founder-engineer who has built businesses before tech, ships zero-to-one products, and connects model quality to users, distribution, revenue, and technical reliability.`,
    excerpt: 'Berkeley EECS infrastructure and AI systems engineer with merged open-source contributions, distributed-systems work, production products, startup ownership, and LLMOps depth.',
  },
  {
    id: 'proof',
    title: 'Operating proof',
    href: '/#projects',
    label: 'Selected work',
    tags: 'metrics users revenue stars students hackathon funding proof pull requests app store',
    body: 'One production PR merged into SkyPilot main, five additional SkyPilot PRs active or in review, 50K+ NutrioMN users, #2 on the App Store in Mongolia, $20K+ MRR and angel funding, 100+ PrimitiveBench GitHub stars, 40,000+ CourseLynx users, and three hackathon wins.',
    excerpt: 'Proof includes one verified merged SkyPilot PR plus five active contributions, a #2 App Store ranking in Mongolia, 50K+ product users, $20K+ MRR and angel funding, 100+ open-source stars, and 40,000+ users reached through CourseLynx.',
  },
]

const knowledgeBase = [...profileDocuments, ...projectDocuments, ...experienceDocuments, ...skillDocuments]

export function retrieveKhasKnowledge(query, limit = 3) {
  const tokens = expandedTokens(query)
  return knowledgeBase
    .map((document) => {
      const title = document.title.toLowerCase()
      const tags = document.tags.toLowerCase()
      const body = document.body.toLowerCase()
      const score = tokens.reduce((total, token) => total
        + (title.includes(token) ? 6 : 0)
        + (tags.includes(token) ? 3 : 0)
        + (body.includes(token) ? 1 : 0), 0)
      return { ...document, score }
    })
    .filter((document) => document.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

const sources = {
  profile: [{ label: 'Resume', href: resumePortfolio.resume }, { label: 'Experience', href: '/#experience' }],
  skypilot: [{ label: 'SkyPilot · Berkeley RISELab', href: '/projects/skypilot-riselab' }, { label: 'SkyPilot GitHub', href: 'https://github.com/skypilot-org/skypilot' }],
  primitive: [{ label: 'PrimitiveBench', href: '/projects/primitivebench' }, { label: 'AI systems', href: '/#systems' }],
  nutrio: [{ label: 'NutrioMN', href: '/projects/nutriomn' }],
  comparison: [{ label: 'PM.ai', href: '/projects/pm-ai' }, { label: 'NeuronBook', href: '/projects/neuron-book' }],
  stack: [{ label: 'Technical stack', href: '/#skills' }, { label: 'Agent systems', href: '/#systems' }],
}

function isFollowUp(query) {
  return /^(and\b|but\b|go deeper|how\b|more detail|tell me more|what about|what stack|what was hard|why\b)/i.test(query.trim())
}

function projectFromContext(context) {
  const projectSource = context?.previousSources?.find((source) => source.href?.startsWith('/projects/'))
  if (!projectSource) return null
  const slug = projectSource.href.split('/').filter(Boolean).pop()
  return resumePortfolio.projects.find((project) => project.slug === slug) || null
}

function intentFor(query) {
  const value = query.toLowerCase()
  if (/^(hi|hey|hello|yo|sup|good morning|good afternoon|good evening)\b/.test(value)) return 'greeting'
  if (value.includes('how are you') || value.includes('how is it going')) return 'wellbeing'
  if (/\b(thanks|thank you|appreciate it)\b/.test(value)) return 'thanks'
  if (/\b(bye|goodbye|see you)\b/.test(value)) return 'goodbye'
  if (value.includes('what can you do') || value === 'help' || value.includes('how do i use')) return 'help'
  if (value.includes('who are you') || value.includes('are you an ai')) return 'identity'
  if (value.includes('available') || value.includes('open to work') || value.includes('looking for') || value.includes('internship') || value.includes('full-time') || value.includes('full time') || value.includes('role is he seeking')) return 'availability'
  if (value.includes('education') || value.includes('berkeley') || value.includes('degree') || value.includes('graduate')) return 'education'
  if (value.includes('where are you') || value.includes('location') || value.includes('based')) return 'location'
  if (value.includes('contact') || value.includes('email') || value.includes('linkedin') || value.includes('github')) return 'contact'
  if (value.includes('metric') || value.includes('numbers') || value.includes('traction') || value.includes('users') || value.includes('revenue')) return 'metrics'
  if (value.includes('all project') || value === 'projects' || value.includes('what have you built') || value.includes('what has khas shipped') || value.includes('show ai agent')) return 'projects'
  if (value.includes('business') || value.includes('startup') || value.includes('operator')) return 'operator'
  if (value.includes('hackathon')) return 'hackathons'
  if (value.includes('compare khas') || value.includes('other interns')) return 'differentiation'
  if (value.includes('compare') || (value.includes('pm.ai') && value.includes('neuron'))) return 'comparison'
  if (value.includes('why hire') || value.includes('why should we interview') || value.includes('role fit') || value.includes('fit for')) return 'hire'
  if (value.includes('interview')) return 'interview'
  if (value.includes('backend role')) return 'backend'
  if (value.includes('portage') || value.includes('kv cache') || value.includes('inference state') || value.includes('nsdi') || value.includes('research draft')) return 'portage'
  if (value.includes('skypilot') || value.includes('rise lab') || value.includes('riselab') || value.includes('merged pr') || value.includes('pull request')) return 'skypilot'
  if (value.includes('distributed system') || value.includes('gpu orchestration') || value.includes('ai infrastructure')) return 'infrastructure'
  if (value.includes('strongest') || value.includes('best project')) return 'strongest'
  if (value.includes('primitivebench')) return 'primitive'
  if (value.includes('nutrio')) return 'nutrio'
  if (value.includes('llmops') || value.includes('eval') || value.includes('reliab')) return 'llmops'
  if (value.includes('stack') || value.includes('technologies') || value.includes('skills')) return 'stack'
  if (value.includes('summary') || value.includes('recruiter') || value.includes('who is')) return 'summary'
  return 'retrieval'
}

export function answerKhasQuestion(query, context = {}) {
  const contextualProject = isFollowUp(query) ? projectFromContext(context) : null
  if (contextualProject) {
    const value = query.toLowerCase()
    if (value.includes('stack') || value.includes('technolog')) return {
      text: `For ${contextualProject.title}, I used ${contextualProject.stack.join(', ')}. The important part was how those pieces worked together: ${contextualProject.built}`,
      sources: [{ label: `${contextualProject.title} case study`, href: `/projects/${contextualProject.slug}` }],
    }
    if (value.includes('hard') || value.includes('challenge') || value.includes('learn')) return {
      text: `The core challenge behind ${contextualProject.title} was this: ${contextualProject.problem} The durable lesson was: ${contextualProject.learned}`,
      sources: [{ label: `${contextualProject.title} case study`, href: `/projects/${contextualProject.slug}` }],
    }
    return {
      text: `Here’s the deeper version of ${contextualProject.title}: ${contextualProject.built} ${contextualProject.impact}`,
      sources: [{ label: `${contextualProject.title} case study`, href: `/projects/${contextualProject.slug}` }],
    }
  }

  const contextualQuery = isFollowUp(query) && context.previousQuestion ? `${context.previousQuestion} ${query}` : query
  const intent = intentFor(contextualQuery)

  if (intent === 'greeting') return {
    text: 'Hey—good to meet you. I’m KhasOS, the local portfolio agent for Khas-Erdene. I can give you a quick recruiter summary, unpack a project, explain my LLMOps work, compare systems, or assess role fit. What are you curious about?',
    sources: [],
  }
  if (intent === 'wellbeing') return {
    text: 'Running locally, fully grounded, and not spending a cent on API calls—so I’m doing pretty well. More usefully: I’m ready to answer anything supported by the portfolio.',
    sources: [],
  }
  if (intent === 'thanks') return {
    text: 'Anytime. If you’re evaluating fit, the most revealing next questions are usually about PrimitiveBench, how I engineer reliable agents, or what I owned beyond the code.',
    sources: [{ label: 'Selected work', href: '/#work' }],
  }
  if (intent === 'goodbye') return {
    text: 'Thanks for stopping by. The case studies and GitHub are the best places to verify the work—hope we get to build something ambitious together.',
    sources: [{ label: 'GitHub', href: resumePortfolio.github }, { label: 'Case studies', href: '/#work' }],
  }
  if (intent === 'help') return {
    text: 'You can ask me naturally about projects, architecture, AI agents, LLMOps, RAG, evaluation, technical stack, startup experience, traction, education, availability, or role fit. I can also handle follow-ups like “tell me more,” “what stack did you use?” and “what was hard?”',
    sources: [{ label: 'Portfolio knowledge base', href: '/#work' }],
  }
  if (intent === 'identity') return {
    text: 'I’m KhasOS: a local, source-grounded portfolio assistant for Khas-Erdene. I run entirely in the browser, route questions to verified portfolio context, rank relevant sources, and return grounded answers without an external model or API.',
    sources: [{ label: 'AI systems', href: '/#systems' }],
  }
  if (intent === 'availability') return {
    text: 'I’m seeking AI infrastructure, distributed systems, LLMOps, backend, and high-ownership startup engineering roles. Before graduating, I’m open to internships and meaningful part-time work; full-time roles should align with my expected May 2028 graduation timeline.',
    sources: [{ label: 'Contact and role fit', href: '/#contact' }, { label: 'Experience', href: '/#experience' }],
  }
  if (intent === 'education') return {
    text: 'I’m studying Electrical Engineering and Computer Science at UC Berkeley, with an expected graduation in May 2028. My coursework includes data structures and algorithms, computer networks, machine structures, discrete mathematics, software engineering, full-stack development, and linear algebra.',
    sources: [{ label: 'Career profile', href: '/#resume' }],
  }
  if (intent === 'location') return {
    text: 'I’m based in Berkeley, California, with strong roots in Ulaanbaatar, Mongolia. That cross-market perspective shows up most directly in NutrioMN, which I built specifically around Mongolian food, language, and payment realities.',
    sources: [{ label: 'NutrioMN', href: '/projects/nutriomn' }, { label: 'Resume snapshot', href: '/#resume' }],
  }
  if (intent === 'contact') return {
    text: `You can contact me at ${resumePortfolio.email}, connect on LinkedIn, or review my GitHub. The contact section keeps all three verified links together.`,
    sources: [{ label: 'Email Khas', href: `mailto:${resumePortfolio.email}` }, { label: 'LinkedIn', href: resumePortfolio.linkedin }, { label: 'GitHub', href: resumePortfolio.github }],
  }
  if (intent === 'metrics') return {
    text: 'The headline proof points are one verified production PR merged into SkyPilot main with five additional PRs active or in review, #2 on the App Store in Mongolia, 50K+ NutrioMN users, $20K+ MRR and angel funding, 100+ PrimitiveBench stars, 40,000+ CourseLynx users, and three hackathon wins.',
    sources: [{ label: 'Selected outcomes', href: '/#home' }, { label: 'Selected work', href: '/#projects' }],
  }
  if (intent === 'projects') return {
    text: 'My work spans core SkyPilot contributions through Berkeley RISELab, PrimitiveBench, NutrioMN, CourseLynx systems, Curio AI, NeuronBook, PM.ai, VAULT Collection OS, and a Google Ads Transparency Monitor. SkyPilot is the strongest open-source infrastructure proof; PrimitiveBench is the strongest evaluation proof; NutrioMN is the strongest founder-product proof.',
    sources: [{ label: 'All case studies', href: '/#work' }],
  }
  if (intent === 'operator') return {
    text: 'I approach engineering like an operator: start with a painful problem, ship the smallest credible product, get it in front of users, and connect what works to distribution or revenue. I ran three businesses before tech, have led interns, raised angel funding, pitched to founders and investors, and built both consumer products and technical infrastructure.',
    sources: sources.profile,
  }
  if (intent === 'hackathons') return {
    text: 'I’ve participated in seven hackathons and won three. The important signal is repeated execution under pressure: NeuronBook demonstrates grounded Socratic learning from PDFs, while PM.ai demonstrates multi-agent planning and structured project state.',
    sources: sources.comparison,
  }

  if (intent === 'summary') return {
    text: 'I’m a Berkeley EECS AI infrastructure engineer and founder-builder. I’ve merged a production change into SkyPilot with five additional contributions active, created vendor-neutral evaluation infrastructure, and shipped a multimodal consumer app to #2 on the App Store in Mongolia. I combine backend and distributed-systems depth with LLMOps, product ownership, and startup execution.',
    sources: sources.profile,
  }
  if (intent === 'strongest') return {
    text: 'For AI infrastructure or backend roles, SkyPilot is a strong signal: one verified production PR merged upstream into a 10K+ star compute platform, five additional contributions active or in review, and a separate systems-research workstream through Berkeley RISELab. For LLMOps, PrimitiveBench is strongest. For founder-product roles, NutrioMN shows a #2 App Store ranking in Mongolia, 50K+ users, and $20K+ MRR and angel funding.',
    sources: [...sources.skypilot, ...sources.primitive, ...sources.nutrio],
  }
  if (intent === 'skypilot') return {
    text: 'Through Berkeley RISELab, I have one verified pull request merged into SkyPilot main and five additional pull requests in development, maintainer discussion, or review. Merged PR #10286 prevents API-server basic-auth passwords from leaking through human-readable CLI output and adds focused URL-handling tests. The active PRs are intentionally not counted as merged. Portage is a separate research workstream, not another PR claim.',
    sources: [...sources.skypilot, { label: 'Merged PR #10286', href: 'https://github.com/skypilot-org/skypilot/pull/10286' }],
  }
  if (intent === 'portage') return {
    text: 'Portage is a separate Berkeley RISELab systems-research workstream on whether a recovering cross-cloud AI agent should transfer raw KV cache, compress it, or carry smaller durable artifacts and recompute. The current draft combines exact state-size arithmetic, break-even analysis, 1,334 simulated workflows, an MILP oracle, and a network harness. Its results are analytic and simulated—not final hardware benchmarks—and cross-cloud GPU validation is still in progress.',
    sources: [{ label: 'Portage research section', href: '/projects/skypilot-riselab' }],
  }
  if (intent === 'infrastructure') return {
    text: 'My AI infrastructure experience spans complementary systems work: through Berkeley RISELab, I contribute production Python changes to SkyPilot’s multi-cloud infrastructure and Linux CLI. PrimitiveBench adds evaluation jobs, async execution, Redis caching, tracing, and CI/CD gates.',
    sources: [...sources.skypilot, ...sources.primitive],
  }
  if (intent === 'primitive') return {
    text: 'PrimitiveBench is vendor-neutral evaluation infrastructure for the primitives behind AI systems, including search, extraction, reranking, retrieval, OCR, vector databases, and memory. I designed a modular dataset → adapter → scorer → result-schema pipeline with reproducible runs, held-out evaluation, confidence intervals, and slice-level reporting. It reached 100+ GitHub stars, generated $5K MRR from early evaluation customers, and earned CalCompute partnership proof.',
    sources: sources.primitive,
  }
  if (intent === 'llmops') return {
    text: 'My clearest LLMOps proof is PrimitiveBench: golden datasets, reproducible adapters, statistical scoring, slice-level leaderboards, held-out answers, and MCP-accessible benchmark results. Across other projects, I also use JSON Schema validation, deterministic fallbacks, tool-call boundaries, RAG grounding, LangGraph orchestration, CI/CD eval gates, and tracing-oriented system design. My specialty is making probabilistic model behavior measurable enough to ship.',
    sources: sources.primitive,
  }
  if (intent === 'nutrio') return {
    text: 'NutrioMN is my Mongolian-first multimodal nutrition product. I built the React Native app and Dockerized FastAPI services around vision-language inference, constrained calorie and macro outputs, localized food matching, subscriptions, scan history, and production monitoring. The angel-funded app reached a #2 App Store ranking in Mongolia, 50K+ users, and $20K+ MRR. I optimized AI/ML inference through prompt compression, caching, and constrained outputs; led 6 interns through Agile sprints, code reviews, monitoring, and production releases; and drove 3M+ views with 3 gym sponsorships.',
    sources: sources.nutrio,
  }
  if (intent === 'comparison') return {
    text: 'PM.ai is an agent-orchestration project: it converts unstructured briefs into validated roles, tasks, subtasks, and Supabase-backed execution state through planner and specialist-agent stages. NeuronBook is an AI learning system: it grounds Socratic questioning in page-level PDF context, persists concept memory, and visualizes knowledge decay through Neural Trace. PM.ai demonstrates multi-agent decomposition and structured outputs; NeuronBook demonstrates grounded RAG, stateful learning memory, and human-centered AI interaction.',
    sources: sources.comparison,
  }
  if (intent === 'hire') return {
    text: 'I’m strongest when a role needs both AI-systems depth and zero-to-one ownership. I can design an eval harness, retrieval or tool-calling workflow, structured output contract, backend, and polished product surface—then talk to users, lead a small team, pitch, iterate, and connect engineering decisions to distribution or revenue. My best fit is an AI agent, LLMOps, applied AI, or founder-engineer role where reliability matters as much as demo velocity.',
    sources: sources.profile,
  }
  if (intent === 'backend') return {
    text: 'SkyPilot is the strongest backend-role signal because it shows a production change accepted into a mature multi-cloud infrastructure codebase. NutrioMN adds Dockerized FastAPI services on AWS, PostgreSQL/Supabase, and production inference optimization at 50K+ user scale. PrimitiveBench demonstrates async evaluation jobs and multi-tenant APIs, while CourseLynx adds 99.4% reliable ETL and a p95 latency reduction from 820 ms to 510 ms.',
    sources: [...sources.skypilot, ...sources.nutrio, { label: 'PrimitiveBench', href: '/projects/primitivebench' }, { label: 'CourseLynx', href: '/projects/courselynx' }],
  }
  if (intent === 'differentiation') return {
    text: 'Compared with a typical internship profile, my differentiator is production breadth backed by evidence: a verified merged PR in a 10K+ star infrastructure project plus five active contributions, distributed GPU systems work, an open-source evaluation platform, a #2 App Store product in Mongolia with 50K+ users, and ownership across engineering, hiring, releases, and distribution. I can operate beyond a narrow ticket queue without losing engineering rigor.',
    sources: sources.profile,
  }
  if (intent === 'interview') return {
    text: 'Good interview questions: 1) How did you prevent PrimitiveBench from producing misleading “one winner” rankings? 2) How would you design an eval gate for a tool-using RAG agent? 3) What failed during NutrioMN’s vision and localization loop? 4) Why did PM.ai need multiple agent stages instead of one prompt? 5) How did CourseLynx separate flexible reasoning from trusted course facts? 6) What would you instrument with OpenTelemetry in a production agent?',
    sources: [{ label: 'Case studies', href: '/#work' }, { label: 'AI systems', href: '/#systems' }],
  }
  if (intent === 'stack') return {
    text: 'Infrastructure and backend: Python, Go, Java, C++, FastAPI, PostgreSQL, Redis, Docker, Kubernetes, AWS, Linux, REST APIs, concurrency, CI/CD, observability, and distributed systems. AI/LLMOps: RAG, LangChain, LangGraph, vector search, VLMs, constrained outputs, agent orchestration, evaluation harnesses, and deployment gates. Product: TypeScript, React, Next.js, React Native, and Node.js.',
    sources: sources.stack,
  }

  const matches = retrieveKhasKnowledge(contextualQuery)
  if (!matches.length) return {
    text: 'I could not find a confident match in the portfolio knowledge base. Try asking about a named project, AI agents, LLMOps, technical stack, startup experience, metrics, or role fit.',
    sources: [{ label: 'Browse selected work', href: '/#work' }],
    lowConfidence: true,
  }

  return {
    text: `The closest evidence in my portfolio is ${matches.map((match) => match.title).join(' and ')}. ${matches.map((match) => match.excerpt).join(' ')}`,
    sources: matches.map((match) => ({ label: match.label, href: match.href })),
  }
}
