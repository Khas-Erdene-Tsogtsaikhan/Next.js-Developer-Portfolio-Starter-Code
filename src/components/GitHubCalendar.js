import { useState } from 'react'
import styles from '@/styles/Personal.module.css'

const colors = {
  NONE: '#e4eff8',
  FIRST_QUARTILE: '#b1d0ed',
  SECOND_QUARTILE: '#7faddd',
  THIRD_QUARTILE: '#4488c8',
  FOURTH_QUARTILE: '#0e56a2',
}
const dayMs = 86400000
const pitch = 12
const weekday = (index) => 26 + (index * 2 + 1) * pitch
const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })
const formatDate = (date) => dateFormat.format(Date.parse(date))

export default function GitHubCalendar({ activity }) {
  const [hovered, setHovered] = useState(null)
  const yearStart = Date.UTC(activity.year, 0, 1)
  const firstSunday = yearStart - new Date(yearStart).getUTCDay() * dayMs
  const weekOf = (timestamp) => Math.floor((timestamp - firstSunday) / (7 * dayMs))
  const yearWeeks = weekOf(Date.UTC(activity.year, 11, 31)) + 1
  const julyWeek = weekOf(Date.UTC(activity.year, 6, 1))
  // Split at a week boundary so the desktop grid stays continuous across June and July.
  const bands = [
    { startWeek: 0, weeks: julyWeek, startMonth: 0, days: [] },
    { startWeek: julyWeek, weeks: yearWeeks - julyWeek, startMonth: 6, days: [] },
  ]
  for (const day of activity.days) {
    const timestamp = Date.parse(day.date)
    const week = weekOf(timestamp)
    const band = week < julyWeek ? bands[0] : bands[1]
    band.days.push({ ...day, column: week - band.startWeek, row: new Date(timestamp).getUTCDay() })
  }
  const total = activity.totalContributions.toLocaleString('en-US')
  return (
    <section className={styles.activity} aria-labelledby="github-heading">
      <h2 className={styles.activityHeading} id="github-heading"><a href={activity.source}>my year on github</a></h2>
      <div className={styles.calendar} role="img"
        aria-label={`${total} GitHub contributions in ${activity.year}, January 1 through ${formatDate(activity.through)}. Darker blue indicates more contributions.`}
        style={{ '--first-band': `${bands[0].weeks * pitch}fr`, '--second-band': `${bands[1].weeks * pitch}fr` }}
        onMouseLeave={() => setHovered(null)}>
        {bands.map((band) => (
          <div key={band.startMonth} className={styles.calendarBand} style={{ '--band-width': `${band.weeks * pitch}fr` }}>
            <svg className={styles.weekdays} viewBox="0 0 28 110" aria-hidden="true">
              {['Mon', 'Wed', 'Fri'].map((label, i) => <text key={label} x="0" y={weekday(i)}>{label}</text>)}
            </svg>
            <svg viewBox={`0 0 ${band.weeks * pitch} 110`} aria-hidden="true">
              {Array.from({ length: 6 }, (_, i) => {
                const month = Date.UTC(activity.year, band.startMonth + i, 1)
                return <text key={month} x={(weekOf(month) - band.startWeek) * pitch} y="10">{monthFormat.format(month)}</text>
              })}
              {band.days.map((day) => {
                const label = `${day.contributionCount} contribution${day.contributionCount === 1 ? '' : 's'} on ${formatDate(day.date)}`
                return <rect key={day.date} x={day.column * pitch} y={18 + day.row * pitch}
                  width="9" height="9" rx="2" fill={colors[day.contributionLevel]} onMouseEnter={() => setHovered(label)}>
                  <title>{label}</title>
                </rect>
              })}
            </svg>
          </div>
        ))}
      </div>
      <p className={styles.calendarMeta} title={`Updated ${formatDate(activity.through)}, ${activity.year}`}>
        {hovered || `${total} contributions in ${activity.year}`}
      </p>
    </section>
  )
}
