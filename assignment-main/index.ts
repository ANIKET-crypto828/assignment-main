console.log("Hello via Bun!");

import { cors } from 'hono/cors'

app.use('*', cors({
  origin: 'http://localhost:5173', // SvelteKit dev server
  credentials: true,
}))