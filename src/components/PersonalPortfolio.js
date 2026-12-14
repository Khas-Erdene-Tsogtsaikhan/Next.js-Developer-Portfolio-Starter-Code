import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { ChartNoAxesColumnIncreasing } from 'lucide-react'
import { resumePortfolio as data } from '@/data/resumePortfolio'
import GitHubCalendar from './GitHubCalendar'
import styles from '@/styles/Personal.module.css'

const selectedWork = data.projects.filter((project) => project.featured)
const description = 'AI infra researcher, founder & cto at Avel and NutrioMN, with technical experience at NVIDIA, BAIR, and UC Berkeley. Part of SkyDeck Batch 23 and Jason Calacanis’ LAUNCH Cohort 13.'

export default function PersonalPortfolio({ activity }) {
  return (
    <div className={styles.page}>
      <Head>
        <title>Khas-Erdene Tsogtsaikhan</title>
        <meta name="description" content={description} />
        <meta name="theme-color" content="#ffffff" />
        <meta property="og:title" content={data.name} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://khaserdene.com" />
        <link rel="canonical" href="https://khaserdene.com" />
      </Head>
      <a className={styles.skipLink} href="#work">Skip to selected work</a>
      <main className={styles.main}>
        <header className={styles.hero}>
          <Image src="/images/profile/khas-github.png" alt={data.name} width={96} height={96} className={styles.portrait} priority />
          <h1>khas-erdene.</h1>
          <p className={styles.fullName}>sf bay area <span>·</span> founder <span>·</span> ai researcher</p>
          <p className={styles.bio}>
            AI infra researcher, founder &amp; cto at <Link href="/projects/avel-aero">Avel</Link> and <Link href="/projects/nutriomn">NutrioMN</Link>, with technical experience at <Link href="/projects/skypilot-riselab">NVIDIA</Link>, <Link href="/projects/bair">BAIR</Link>, and <a href="https://www.berkeley.edu/">UC Berkeley</a>.{' '}
            <span className={styles.cohorts}>Part of <a href="https://skydeck.berkeley.edu/">SkyDeck Batch 23</a> and Jason Calacanis’ <a href="https://launch.co/">LAUNCH Cohort 13</a>.</span>
          </p>
          <nav className={styles.links} aria-label="Personal links">
            <a href={data.resume}><span aria-hidden="true">📄</span>resume</a>
            <span aria-hidden="true"> · </span>
            <a href={data.github}><span aria-hidden="true">💻</span>github</a>
            <span aria-hidden="true"> · </span>
            <a href={data.linkedin}><span aria-hidden="true">💼</span>linkedin</a>
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${data.email}`}><span aria-hidden="true">✉️</span>email</a>
          </nav>
        </header>

        <GitHubCalendar activity={activity} />

        <section className={styles.work} id="work" aria-labelledby="work-heading">
          <h2 id="work-heading">selected work</h2>
          <ul className={styles.workList}>
            {selectedWork.map((project) => (
              <li key={project.slug}>
                <Link className={styles.workLink} href={`/projects/${project.slug}`}>
                  <span className={styles.workMark} data-project={project.slug} aria-hidden="true">
                    {project.slug === 'skypilot-riselab' ? (
                      <span className={styles.nvidiaEye} style={{ maskImage: `url(${project.image})` }} />
                    ) : project.image ? (
                      <Image src={project.image} width={44} height={44} alt="" />
                    ) : (
                      <ChartNoAxesColumnIncreasing size={24} strokeWidth={1.7} />
                    )}
                  </span>
                  <span className={styles.workText}>
                    <span className={styles.workTitle}>{project.shortTitle || project.title}</span>{' '}
                    <span className={styles.workDot} aria-hidden="true"> · </span>
                    <span className={styles.workSummary}>{project.homeSummary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}
