import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'
import { resumePortfolio } from '@/data/resumePortfolio'
import styles from '@/styles/ProjectDetail.module.css'

export default function ProjectDetail({ project }) {
  return (
    <div className={styles.page}>
      <Head>
        <title>{`${project.title} — Khas-Erdene Tsogtsaikhan`}</title>
        <meta name="description" content={project.description} />
        <link rel="canonical" href={`https://khaserdene.com/projects/${project.slug}`} />
        <link rel="icon" href="/favicon.svg" />
      </Head>
      <div className={styles.container}>
        <header className={styles.nav}><Link href="/#work"><ArrowLeft size={14} aria-hidden="true" />Back to work</Link><Link href="/">khas-erdene.</Link></header>
        <main>
          <header className={styles.hero}>
            <p>{project.type}</p>
            <h1>{project.title}</h1>
            <div className={styles.meta}><span>{project.role}</span><span>{project.period}</span></div>
            <p className={styles.description}>{project.description}</p>
            {project.links.length > 0 && <nav className={styles.links} aria-label="Project links">{project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={13} aria-hidden="true" /></a>)}</nav>}
          </header>
          <section className={styles.highlights} aria-labelledby="highlights"><h2 id="highlights">At a glance</h2><ul>{project.impactBullets.map((item) => <li key={item}>{item}</li>)}</ul></section>
          {project.media && <figure className={styles.media} data-fit={project.mediaFit}><div><Image src={project.media} alt={project.mediaAlt} fill sizes="(max-width: 720px) 100vw, 680px" /></div><figcaption>{project.mediaLabel}</figcaption></figure>}
          {project.sections.map((section) => <section className={styles.section} key={section.title}><h2>{section.title}</h2><p>{section.copy}</p></section>)}
        </main>
        <footer className={styles.footer}><Link href="/#work"><ArrowLeft size={14} aria-hidden="true" />All work</Link><a href={`mailto:${resumePortfolio.email}`}>Get in touch<ArrowUpRight size={13} aria-hidden="true" /></a></footer>
      </div>
    </div>
  )
}
export function getStaticPaths() {
  return { paths: resumePortfolio.projects.map((project) => ({ params: { slug: project.slug } })), fallback: false }
}
export function getStaticProps({ params }) {
  const project = resumePortfolio.projects.find((item) => item.slug === params.slug)
  return project ? { props: { project } } : { notFound: true }
}
