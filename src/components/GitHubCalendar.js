import { useState } from 'react'
import activity from '@/data/github-activity.json'
import styles from '@/styles/Personal.module.css'

const colors = {
  NONE: '#e4eff8',
  FIRST_QUARTILE: '#b1d0ed',
  SECOND_QUARTILE: '#7faddd',
  THIRD_QUARTILE: '#4488c8',
  FOURTH_QUARTILE: '#0e56a2',
}
const dayMs = 86400000
const formatDate = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', timeZone: 'UTC',
})

export default function GitHubCalendar() {
  const [hovered, setHovered] = useState(null)
  const yearStart = Date.UTC(activity.year, 0, 1)
  const firstWeekday = new Date(yearStart).getUTCDay()
  const daysInYear = (Date.UTC(activity.year + 1, 0, 1) - yearStart) / dayMs
  const columns = Math.ceil((daysInYear + firstWeekday) / 7)
  const pitch = 12
  const left = 28
  const width = left + columns * pitch
  const months = Array.from({ length: 12 }, (_, month) => {
    const date = new Date(Date.UTC(activity.year, month, 1))
    const offset = (date.getTime() - yearStart) / dayMs + firstWeekday
    return { label: date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }), x: left + Math.floor(offset / 7) * pitch }
  })

  return (
    <section className={styles.activity} aria-labelledby="github-heading">
      <div className={styles.activityHeading}>
        <h2 id="github-heading">
          <a href={activity.source} aria-label={`View my ${activity.year} contributions on GitHub`}>
            My year on GitHub
          </a>
        </h2>
      </div>
      <div className={styles.calendarScroll}>
        <svg viewBox={`0 0 ${width} 110`} className={styles.calendar} role="img" aria-labelledby="calendar-title calendar-description" onMouseLeave={() => setHovered(null)}>
          <title id="calendar-title">{`${activity.totalContributions.toLocaleString('en-US')} GitHub contributions in ${activity.year}`}</title>
          <desc id="calendar-description">Daily activity from January 1 through {formatDate(activity.through)}. Darker blue indicates more contributions. Future dates are not shown.</desc>
          {months.map((month) => <text key={month.label} x={month.x} y="10">{month.label}</text>)}
          {['Mon', 'Wed', 'Fri'].map((day, i) => <text key={day} x="0" y={26 + (i * 2 + 1) * pitch}>{day}</text>)}
          {activity.days.map((day) => {
            const offset = (Date.parse(`${day.date}T00:00:00Z`) - yearStart) / dayMs + firstWeekday
            const label = `${day.contributionCount} contribution${day.contributionCount === 1 ? '' : 's'} on ${formatDate(day.date)}`
            return <rect key={day.date} x={left + Math.floor(offset / 7) * pitch} y={18 + (offset % 7) * pitch} width="9" height="9" rx="2" fill={colors[day.contributionLevel]} onMouseEnter={() => setHovered(label)}><title>{label}</title></rect>
          })}
        </svg>
      </div>
      <p className={styles.calendarMeta} title={`Updated ${formatDate(activity.through)}, ${activity.year}`}>
        {hovered || `${activity.totalContributions.toLocaleString('en-US')} contributions in ${activity.year}`}
      </p>
    </section>
  )
}
