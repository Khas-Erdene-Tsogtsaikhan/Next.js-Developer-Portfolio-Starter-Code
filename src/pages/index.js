import { fetchCalendar } from '@/lib/github-calendar.cjs'
import snapshot from '@/data/github-activity.json'

export { default } from '@/components/PersonalPortfolio'

export async function getStaticProps({ revalidateReason }) {
  try {
    const activity = await fetchCalendar()
    return { props: { activity }, revalidate: 86400 }
  } catch (error) {
    // Allow offline local builds. In production, a failed refresh preserves the last good page.
    if (!process.env.VERCEL && revalidateReason === 'build') {
      console.warn('Using the bundled GitHub calendar:', error.message)
      return { props: { activity: snapshot }, revalidate: 300 }
    }
    throw error
  }
}
