/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,
  async redirects() {
    return [
      { source: '/projects/carbon-aware-ai-scheduler', destination: '/#work', permanent: true },
      {
        source: '/projects/databricks-ai-infrastructure',
        destination: '/#work',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
