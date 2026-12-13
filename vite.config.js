import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const FITNESS_TIPS = [
  { category: 'Hydration', tip: 'Drink 500ml of water 30 minutes before your workout to boost energy and prevent cramps.' },
  { category: 'Recovery', tip: 'Aim for 7-9 hours of quality sleep so your muscles can repair and grow stronger.' },
  { category: 'Nutrition', tip: 'Pair complex carbs with lean protein within 60 minutes after strength training.' },
  { category: 'Training', tip: 'Focus on progressive overload - add small weight or 1-2 reps each week with clean form.' },
  { category: 'Consistency', tip: 'Even a 20-minute brisk walk or mobility session keeps your gym habit alive on busy days.' },
]

/**
 * Minimal local REST API plugin for Vite dev & preview servers (/api/health, /api/tip)
 */
function fitzoneMiniApi() {
  const registerRoutes = (middlewares) => {
    middlewares.use((req, res, next) => {
      if (!req.url || !req.url.startsWith('/api/')) return next()

      const url = new URL(req.url, 'http://localhost')

      if (req.method === 'GET' && url.pathname === '/api/health') {
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ status: 'ok', app: 'FitZone', timestamp: new Date().toISOString() }))
        return
      }

      if (req.method === 'GET' && url.pathname === '/api/tip') {
        const isRandom = url.searchParams.get('random') === '1'
        const index = isRandom
          ? Math.floor(Math.random() * FITNESS_TIPS.length)
          : new Date().getDate() % FITNESS_TIPS.length
        const selected = FITNESS_TIPS[index]

        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ ...selected, source: 'FitZone API' }))
        return
      }

      res.statusCode = 404
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: 'API route not found' }))
    })
  }

  return {
    name: 'fitzone-mini-api',
    configureServer(server) {
      registerRoutes(server.middlewares)
    },
    configurePreviewServer(server) {
      registerRoutes(server.middlewares)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), fitzoneMiniApi()],
})
