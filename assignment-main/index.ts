// backend/src/index.ts - Main entry point for backend server
import { serve } from '@hono/node-server'
import app from './src/app'

// Get port from environment or use default
const port = parseInt(process.env.PORT || '3000', 10)

console.log('🚀 Starting Bulk Email Sender Backend...')
console.log(`📍 Server will start on http://localhost:${port}`)
console.log(`📡 API endpoints available at http://localhost:${port}/api/*`)
console.log(`🔐 CORS enabled for http://localhost:5173 (SvelteKit dev server)`)
console.log('')

// Start the server
serve({
  fetch: app.fetch,
  port
})

console.log(`✅ Server running on http://localhost:${port}`)
console.log(`\n📝 Available endpoints:`)
console.log(`   POST   /auth/register       - Register new user`)
console.log(`   POST   /auth/login          - Login user`)
console.log(`   POST   /auth/logout         - Logout user`)
console.log(`   GET    /auth/me             - Get current user`)
console.log(`   GET    /user/info           - Get user information`)
console.log(``)
console.log(`   GET    /config/smtp         - Get user SMTP configs`)
console.log(`   POST   /config/smtp         - Create SMTP config`)
console.log(`   PUT    /config/smtp/:id     - Update SMTP config`)
console.log(`   DELETE /config/smtp/:id     - Delete SMTP config`)
console.log(`   POST   /config/smtp/test    - Test SMTP connection`)
console.log(``)
console.log(`   POST   /send                - Send bulk emails`)
console.log(`   POST   /parse-excel         - Parse Excel file`)
console.log(`   GET    /batch-status        - Get batch job status`)
console.log(`   POST   /batch-pause         - Pause batch job`)
console.log(`   POST   /batch-resume        - Resume batch job`)
console.log(`   DELETE /batch-cancel        - Cancel batch job`)
console.log(``)
console.log(`   GET    /scheduled-jobs      - Get scheduled jobs`)
console.log(`   DELETE /scheduled-jobs/:id  - Cancel scheduled job`)
console.log(``)
console.log(`   GET    /report              - Get email reports`)
console.log(`   GET    /report/export/csv   - Export logs as CSV`)
console.log(`   GET    /report/export/json  - Export logs as JSON`)
console.log(`   DELETE /report/clear        - Clear all logs`)
console.log(``)
console.log(`   GET    /dashboard/poll-status - Get polling status`)
console.log(`   GET    /dashboard/data        - Get dashboard data`)
console.log(``)
console.log(`🎯 Frontend should connect to: http://localhost:${port}`)
console.log(``)

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down gracefully...')
  process.exit(0)
})

process.on('SIGTERM', () => {
  console.log('\n👋 Shutting down gracefully...')
  process.exit(0)
})