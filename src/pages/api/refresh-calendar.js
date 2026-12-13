export default async function refreshCalendar(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).end()
  }
  if (!process.env.CRON_SECRET || req.headers.authorization !== 'Bearer ' + process.env.CRON_SECRET) {
    return res.status(401).end()
  }
  try {
    await res.revalidate('/')
    return res.status(200).json({ refreshed: true })
  } catch (error) {
    console.error('Calendar refresh failed:', error.message)
    return res.status(502).json({ refreshed: false })
  }
}
