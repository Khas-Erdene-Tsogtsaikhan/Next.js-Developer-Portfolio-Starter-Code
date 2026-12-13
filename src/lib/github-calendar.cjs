const { parse } = require('node-html-parser')

const username = 'Khas-Erdene-Tsogtsaikhan'
const profile = 'https://github.com/' + username
const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE']
const dayMs = 86400000
const pacificDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
})

function parseCalendar(html, through) {
  const year = Number(through.slice(0, 4))
  const from = year + '-01-01'
  const root = parse(html)
  const labels = new Map(root.querySelectorAll('tool-tip[for]').map((tip) => [tip.getAttribute('for'), tip.text.trim()]))
  const days = []
  for (const cell of root.querySelectorAll('td[data-date]')) {
    const date = cell.getAttribute('data-date')
    if (date < from || date > through) continue
    const level = cell.getAttribute('data-level')
    const label = labels.get(cell.getAttribute('id')) || ''
    const count = /^(No|\d[\d,]*) contributions? on\b/i.exec(label)
    if (!count || !/^[0-4]$/.test(level)) throw new Error('Unrecognized GitHub calendar cell: ' + date)
    days.push({
      date,
      contributionCount: count[1].toLowerCase() === 'no' ? 0 : Number(count[1].replace(/,/g, '')),
      contributionLevel: levels[Number(level)],
    })
  }
  days.sort((a, b) => a.date.localeCompare(b.date))
  const start = Date.parse(from)
  const expectedDays = (Date.parse(through) - start) / dayMs + 1
  if (days.length !== expectedDays || days.some((day, i) => Date.parse(day.date) !== start + i * dayMs)) {
    throw new Error('GitHub returned an incomplete contribution calendar')
  }
  return {
    username, year, through, source: profile + '?tab=overview&from=' + from + '&to=' + through,
    totalContributions: days.reduce((sum, day) => sum + day.contributionCount, 0), days,
  }
}

async function fetchCalendar() {
  const through = pacificDate.format(new Date())
  const from = through.slice(0, 4) + '-01-01'
  const url = new URL('https://github.com/users/' + username + '/contributions')
  url.search = new URLSearchParams({ from, to: through }).toString()
  const response = await fetch(url, {
    headers: { Accept: 'text/html', 'Accept-Language': 'en-US', 'User-Agent': 'khaserdene.com contribution calendar' },
    signal: AbortSignal.timeout(10000),
  })
  if (!response.ok) throw new Error('GitHub calendar request failed with HTTP ' + response.status)
  return parseCalendar(await response.text(), through)
}

module.exports = { fetchCalendar, parseCalendar }
