/* Refresh the public contribution snapshot; requires an authenticated GitHub CLI. */
const { execFileSync } = require('node:child_process')
const { writeFileSync } = require('node:fs')
const { resolve } = require('node:path')

const username = 'Khas-Erdene-Tsogtsaikhan'
const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date())
const year = Number(today.slice(0, 4))
const from = `${year}-01-01T00:00:00Z`
const to = new Date().toISOString()
const query = `query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`
try {
  const response = JSON.parse(execFileSync('gh', [
    'api', 'graphql', '-f', `query=${query}`, '-f', `login=${username}`, '-f', `from=${from}`, '-f', `to=${to}`,
  ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }))
  if (response.errors?.length) throw new Error('GitHub returned GraphQL errors; existing snapshot preserved.')
  const days = response.data.user.contributionsCollection.contributionCalendar.weeks
    .flatMap((week) => week.contributionDays).filter((day) => day.date <= today && day.date.startsWith(`${year}-`))
  const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE']
  if (!days.length || new Set(days.map((day) => day.date)).size !== days.length ||
      days.some((day) => !Number.isInteger(day.contributionCount) || day.contributionCount < 0 || !levels.includes(day.contributionLevel))) {
    throw new Error('Unexpected calendar response; existing snapshot preserved.')
  }
  const snapshot = {
    username, year, through: today,
    source: `https://github.com/${username}?tab=overview&from=${year}-01-01&to=${today}`,
    totalContributions: days.reduce((total, day) => total + day.contributionCount, 0), days,
  }
  writeFileSync(resolve(__dirname, '../src/data/github-activity.json'), JSON.stringify(snapshot, null, 2) + '\n')
  console.log(`Saved ${days.length} days and ${snapshot.totalContributions} contributions for ${year}.`)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
