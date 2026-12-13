import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { ChartNoAxesColumnIncreasing } from 'lucide-react'
import { resumePortfolio as data } from '@/data/resumePortfolio'
import GitHubCalendar from './GitHubCalendar'
import styles from '@/styles/Personal.module.css'

const selectedWork = data.projects.filter((project) => project.featured)

export default function PersonalPortfolio({ activity }) {
  return (
    <div className={styles.page}>
      <Head>
        <title>Khas-Erdene Tsogtsaikhan</title>
        <meta name="description" content="Khas-Erdene studies EECS at Berkeley and builds AI agents for private aviation as CTO at Avel. He founded NutrioMN and researched AI infrastructure at NVIDIA." />
        <meta name="theme-color" content="#fefefe" />
        <meta property="og:title" content={data.name} />
        <meta property="og:description" content="Software for private aviation, AI infrastructure, and LLM evaluation." />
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
            I study EECS at Berkeley. As CTO at <Link href="/projects/avel-aero">Avel</Link>, I build AI agents for private aviation.
            {' '}Previously, I founded <Link href="/projects/nutriomn">NutrioMN</Link> and researched AI infrastructure at <Link href="/projects/skypilot-riselab">NVIDIA</Link>.
          </p>
          <nav className={styles.links} aria-label="Personal links">
            <a href={data.resume}>resume</a>
            <span aria-hidden="true"> · </span>
            <a href={data.github}>github</a>
            <span aria-hidden="true"> · </span>
            <a href={data.linkedin}>linkedin</a>
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${data.email}`}>email</a>
          </nav>
        </header>

        <GitHubCalendar activity={activity} />

        <section className={styles.work} id="work" aria-labelledby="work-heading">
          <h2 id="work-heading">Selected work</h2>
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
                    <span className={styles.workTitle}>{project.shortTitle || project.title}</span>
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
