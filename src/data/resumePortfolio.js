// Source of truth: Khas_Erdene_Tsogtsaikhan_Resume(3).pdf, supplied Dec 12, 2026.
// User edit: remove the NeMo / AutoModel & SkyPilot qualifier from the NVIDIA role title.
const nutrioReach = '50K+ users · 5M+ social media views · $15K\u00a0MRR'

export const resumePortfolio = {
  name: 'Khas-Erdene Tsogtsaikhan',
  initials: 'KT',
  role: 'Engineer & Founder',
  intro: 'I build AI infrastructure and products people use.',
  location: 'Berkeley, California',
  email: 'khaserdene_ts@berkeley.edu',
  linkedin: 'https://www.linkedin.com/in/khas-erdene-tsogtsaikhan/',
  github: 'https://github.com/Khas-Erdene-Tsogtsaikhan',
  resume: '/khas-resume.pdf',
  graduation: 'Expected December 2027',
  education: 'B.S. Electrical Engineering & Computer Sciences, UC Berkeley',
  projects: [
    {
      slug: 'avel-aero', title: 'Avel Aero', role: 'Co-Founder & CTO', period: '2026 – Present',
      type: 'AI agents for private aviation', image: '/images/work/avel-aero.png', featured: true,
      homeSummary: 'Software for charter quotes.',
      proof: '$125K raised · Berkeley SkyDeck Batch 23, Pad-13',
      description: 'An LLM-agent orchestration platform for private aviation, combining durable execution, auditable state, and human approval gates to move charter inquiries toward decision-ready quotes.',
      impactBullets: [
        'Raised $125K in funding and was selected for Berkeley SkyDeck Batch 23 Pad-13: 40 of 4,000 applicants.',
        'Architected the platform around durable execution, auditable state, and human approval gates.',
        'Onboarded and technically managed five engineering interns, coordinating architecture and code reviews.',
        'Supported four design partners, including a paid pilot, and a pipeline of more than 40 operators.',
      ],
      sections: [
        { title: 'What I built', copy: 'I architected the agent orchestration platform and its execution model. Charter inquiries progress through auditable workflow state, with human approval gates before decisions move forward.' },
        { title: 'Building the team and business', copy: 'Alongside engineering, I onboarded and technically managed five interns, coordinated architecture and code reviews, and supported four design partners, including a paid pilot. Avel Aero raised $125K and was selected for Berkeley SkyDeck Batch 23 Pad-13.' },
      ],
      links: [{ label: 'Avel Aero', href: 'https://www.avel.aero/' }],
    },
    {
      slug: 'skypilot-riselab', title: 'AI infrastructure research', role: 'AI Infrastructure Researcher', period: 'Jun. – Nov. 2026',
      type: 'NVIDIA', shortTitle: 'NVIDIA', image: '/images/work/nvidia-eye.png', featured: true,
      homeSummary: 'Distributed training and GPU orchestration.',
      proof: '2 merged SkyPilot security PRs · 10 targeted test cases',
      description: 'AI infrastructure research focused on distributed LLM training and multi-cloud GPU orchestration, with merged contributions to NVIDIA NeMo/AutoModel and SkyPilot.',
      impactBullets: [
        'Merged contributions to NVIDIA NeMo/AutoModel and SkyPilot.',
        'Hardened SkyPilot with two merged security pull requests.',
        'Prevented malformed cluster-owner IDs and exposed basic-auth passwords in CLI output, with ten targeted unit-test cases.',
      ],
      sections: [
        { title: 'Contributions', copy: 'My contributions supported distributed LLM training in NVIDIA NeMo/AutoModel and multi-cloud GPU orchestration in SkyPilot.' },
        { title: 'Security and correctness', copy: 'Two merged SkyPilot security changes addressed malformed cluster-owner IDs and exposed basic-auth passwords in CLI output. The work included ten targeted unit-test cases.' },
      ],
      links: [{ label: 'SkyPilot', href: 'https://github.com/skypilot-org/skypilot' }, { label: 'Merged PR #10286', href: 'https://github.com/skypilot-org/skypilot/pull/10286' }],
    },
    {
      slug: 'bair', title: 'LLM Tutors for All', role: 'Undergraduate Researcher', period: 'Aug. 2026 – Present',
      type: 'Berkeley Artificial Intelligence Research', shortTitle: 'BAIR', image: '/images/work/bair.png', featured: true,
      homeSummary: 'Evaluating LLM tutors.',
      proof: 'Research with Edwin Vargas · Manuscript in preparation',
      description: 'Undergraduate research at Berkeley Artificial Intelligence Research (BAIR) on LLM tutoring quality, model reliability, and pedagogical behavior.',
      impactBullets: [
        'Investigated LLM-as-a-judge, one-shot prompting, and simulated student–tutor conversations.',
        'Developing LLM tutoring simulation and evaluation methodology under Edwin Vargas.',
        'Contributing to an NSDI-oriented research manuscript currently in preparation.',
      ],
      sections: [
        { title: 'Research focus', copy: 'I investigate how to evaluate LLM tutoring quality, model reliability, and pedagogical behavior through simulated student–tutor conversations, one-shot prompting, and LLM-as-a-judge.' },
        { title: 'Current status', copy: 'I am developing the simulation and evaluation methodology under Edwin Vargas and contributing to an NSDI-oriented research manuscript. The manuscript is in preparation.' },
      ], links: [],
    },
    {
      slug: 'nutriomn', title: 'NutrioMN', role: 'Founder & CTO', period: 'Feb. 2026 – Present',
      type: 'AI nutrition for Mongolian meals', featured: true, image: '/evidence/nutriomn-logo-2026.webp',
      homeSummary: nutrioReach,
      proof: nutrioReach,
      description: 'An AI nutrition app that recognizes Mongolian meals and turns food photos into structured macronutrient logs using multimodal GPT models.',
      impactBullets: [
        'Reached #1 in Health & Fitness and #2 overall in Mongolia’s App Store.',
        'Reached 50K+ users, 5M+ social media views, and $15K in monthly recurring revenue.',
        'Processed more than 700,000 AI requests through the image-to-macronutrient recognition pipeline.',
        'Reduced total model-serving costs by approximately 45% through hybrid inference routing and migration of eligible requests to GPT-4o-mini.',
      ],
      sections: [
        { title: 'What I built', copy: 'I developed an image-to-macronutrient recognition pipeline for Mongolian meals using multimodal GPT models and structured food logging, and launched the consumer app around it.' },
        { title: 'Serving the product at scale', copy: 'The system processed over 700,000 AI requests. Hybrid inference routing and migration of eligible food-recognition requests to GPT-4o-mini reduced total model-serving costs by approximately 45%.' },
      ],
      media: '/evidence/nutriomn-appstore-number-one.webp', mediaAlt: 'NutrioMN in the Mongolia App Store Health & Fitness ranking', mediaLabel: '#1 Health & Fitness in Mongolia', mediaFit: 'phone',
      links: [{ label: 'App Store', href: 'https://apps.apple.com/my/app/nutriomn/id6759483173' }],
    },
    {
      slug: 'primitivebench', title: 'PrimitiveBench', role: 'Co-Founder & AI Infrastructure Engineer', period: 'May 2026 – Present',
      type: 'LLM evaluation infrastructure', icon: 'chart', featured: true,
      homeSummary: 'Regression tests for LLMs.',
      proof: '75+ golden tests · 2 B2B customers · $5K MRR',
      description: 'A vendor-neutral LLM evaluation framework with versioned test suites, automated benchmark pipelines, and model-quality reporting.',
      impactBullets: [
        'Built more than 75 golden tests covering structured output, tool calling, RAG grounding, and regression checks.',
        'Integrated regression checks into CI/CD.',
        'Grew the platform to two B2B customers and $5K in monthly recurring revenue.',
      ],
      sections: [
        { title: 'What I built', copy: 'I built the evaluation framework and automated benchmark pipelines, with versioned test suites and model-quality reporting. The golden tests cover structured output, tool calling, RAG grounding, and regressions.' },
        { title: 'From evaluation to a product', copy: 'CI/CD integration makes evaluation part of the development process. The platform grew to two B2B customers and $5K in monthly recurring revenue.' },
      ],
      media: '/evidence/primitivebench-board.png', mediaAlt: 'PrimitiveBench benchmark results', mediaLabel: 'The benchmark results interface', mediaFit: 'wide',
      links: [{ label: 'Website', href: 'https://www.primitivebench.com/' }, { label: 'Benchmarks', href: 'https://www.primitivebench.com/bench/' }],
    },
    {
      slug: 'pm-ai', title: 'PM.ai', role: 'Claude Track Winner', period: '2026',
      type: 'Callbacks Hackathon', icon: 'terminal',
      homeSummary: 'An AI project manager that turns unstructured briefs into scoped work plans, actionable tasks, and milestones using Claude.',
      proof: 'Claude Track Winner · Callbacks Hackathon',
      description: 'A hackathon project that uses Claude to turn natural-language project briefs into structured, machine-readable work plans.',
      impactBullets: [
        'Won the Claude Track at Callbacks Hackathon.',
        'Built an AI project manager that converts unstructured briefs into scoped work plans, actionable tasks, and milestones.',
        'Prototyped structured task generation and project-context retrieval for consistent, machine-readable plans.',
      ],
      sections: [
        { title: 'What I built', copy: 'I built an AI project manager using Claude, with structured task generation and project-context retrieval. It converts natural-language requirements into scoped work plans, actionable tasks, and milestones.' },
        { title: 'Outcome', copy: 'The project won the Claude Track at Callbacks Hackathon in 2026.' },
      ], links: [],
    },
  ],
  experience: [
    { company: 'Avel Aero', role: 'Co-Founder & CTO', period: '2026 – Present', slug: 'avel-aero' },
    { company: 'NVIDIA', role: 'AI Infrastructure Researcher', period: 'Jun. – Nov. 2026', slug: 'skypilot-riselab', summary: 'Distributed LLM training, multi-cloud GPU orchestration, and merged security contributions.' },
    { company: 'Berkeley AI Research (BAIR)', role: 'Undergraduate Researcher', period: 'Aug. 2026 – Present', slug: 'bair', summary: 'LLM tutoring simulation and evaluation under Edwin Vargas.' },
    { company: 'NutrioMN', role: 'Founder & CTO', period: 'Feb. 2026 – Present', slug: 'nutriomn' },
  ],
  skills: [
    { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C', 'HTML/CSS'] },
    { group: 'Tools', items: ['Git', 'Docker', 'AWS', 'Cloudflare Workers'] },
    { group: 'Frameworks & systems', items: ['FastAPI', 'React', 'Next.js', 'PostgreSQL', 'Supabase', 'Redis', 'PyTorch', 'LLM evaluation'] },
  ],
  honors: ['USACO Gold', '3× Hackathon Winner', 'World Mathematics Invitational Bronze Medal'],
}
