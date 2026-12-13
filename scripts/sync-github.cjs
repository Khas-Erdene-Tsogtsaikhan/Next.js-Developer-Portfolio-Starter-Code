const { writeFileSync } = require('node:fs')
const { resolve } = require('node:path')
const { fetchCalendar } = require('../src/lib/github-calendar.cjs')

async function sync() {
  const snapshot = await fetchCalendar()
  writeFileSync(resolve(__dirname, '../src/data/github-activity.json'), JSON.stringify(snapshot, null, 2) + '\n')
  console.log('Saved ' + snapshot.totalContributions + ' contributions through ' + snapshot.through)
}

sync().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
