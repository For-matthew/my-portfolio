import { createHash } from 'node:crypto'
import { neon } from '@neondatabase/serverless'

// ─────────────────────────────────────────────────────────────
// Contact form endpoint (Vercel Serverless Function)
//
// Protection layers, in order:
//   1. Method, content-type, and same-origin checks
//   2. Request body size limit (10 KB)
//   3. Fast in-memory rate limit (per warm instance)
//   4. Anti-spam: honeypot field + "filled in too fast" check
//   5. Type, length, and email validation
//   6. Database rate limit shared by every instance (Neon)
//
// Environment variables: DATABASE_URL, RESEND_API_KEY, CONTACT_EMAIL
// Optional: RATE_LIMIT_SALT (any random string, used to hash IPs)
// ─────────────────────────────────────────────────────────────

const MAX_BODY_BYTES = 10 * 1024
const LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  message: { min: 10, max: 2000 },
}
const MIN_FILL_TIME_MS = 3000 // people need at least a few seconds to type a message
const MEMORY_WINDOW_MS = 60 * 1000
const MEMORY_MAX_HITS = 5 // any request, valid or not, per IP per minute
const DB_LIMITS = [
  { minutes: 10, max: 3 }, // 3 messages per 10 minutes
  { minutes: 24 * 60, max: 10 }, // 10 messages per day
]

const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .,'’-]*$/u

// ---------- helpers ----------

const memoryHits = new Map()

function hitMemoryLimit(key) {
  const now = Date.now()
  const recent = (memoryHits.get(key) || []).filter((t) => now - t < MEMORY_WINDOW_MS)
  recent.push(now)
  memoryHits.set(key, recent)
  if (memoryHits.size > 5000) memoryHits.clear() // keep memory bounded
  return recent.length > MEMORY_MAX_HITS
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length) return forwarded.split(',')[0].trim()
  return req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown'
}

// Store a one-way hash, never the raw IP address.
function hashIp(ip) {
  const salt = process.env.RATE_LIMIT_SALT || 'portfolio-contact'
  return createHash('sha256').update(`${salt}:${ip}`).digest('hex')
}

// Remove invisible control characters; keep normal line breaks in the message.
function clean(value, { multiline = false } = {}) {
  const pattern = multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g
  return value.replace(pattern, '').trim()
}

function isValidEmail(email) {
  if (email.length > LIMITS.email.max || !EMAIL_RE.test(email)) return false
  const [local, domain] = email.split('@')
  return local.length <= 64 && !local.startsWith('.') && !local.endsWith('.') && !local.includes('..') && domain.length <= 253
}

function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body)
    } catch {
      return null
    }
  }
  return null
}

// Returns an error message, or '' when everything is valid.
function validate({ name, email, message }) {
  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
    return 'Name, email, and message must be text.'
  }
  if (name.length < LIMITS.name.min || name.length > LIMITS.name.max) {
    return `Name must be ${LIMITS.name.min}–${LIMITS.name.max} characters.`
  }
  if (!NAME_RE.test(name)) return 'Name can only contain letters, spaces, and basic punctuation.'
  if (!isValidEmail(email)) return 'Please enter a valid email address.'
  if (message.length < LIMITS.message.min || message.length > LIMITS.message.max) {
    return `Message must be ${LIMITS.message.min}–${LIMITS.message.max} characters.`
  }
  return ''
}

let tableReady = null
function ensureRateTable(sql) {
  tableReady ??= sql`
    CREATE TABLE IF NOT EXISTS contact_rate_limits (
      id BIGSERIAL PRIMARY KEY,
      ip_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `.then(() => sql`CREATE INDEX IF NOT EXISTS contact_rate_limits_ip_time ON contact_rate_limits (ip_hash, created_at)`)
    .catch((err) => {
      tableReady = null
      throw err
    })
  return tableReady
}

async function hitDatabaseLimit(sql, ipHash) {
  await ensureRateTable(sql)
  const [row] = await sql`
    SELECT
      COUNT(*) FILTER (WHERE created_at > now() - interval '10 minutes') AS short_count,
      COUNT(*) FILTER (WHERE created_at > now() - interval '1 day') AS day_count
    FROM contact_rate_limits
    WHERE ip_hash = ${ipHash}
  `
  return Number(row.short_count) >= DB_LIMITS[0].max || Number(row.day_count) >= DB_LIMITS[1].max
}

// ---------- handler ----------

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const contentType = req.headers['content-type'] || ''
  if (!contentType.includes('application/json')) {
    return res.status(415).json({ error: 'Content-Type must be application/json.' })
  }

  // Only accept submissions from this site.
  const origin = req.headers.origin
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.host) return res.status(403).json({ error: 'Forbidden.' })
    } catch {
      return res.status(403).json({ error: 'Forbidden.' })
    }
  }

  // Body size limit: check the declared size, then the parsed size.
  const declared = Number(req.headers['content-length'] || 0)
  if (declared > MAX_BODY_BYTES) return res.status(413).json({ error: 'Message is too large.' })

  const body = parseBody(req)
  if (!body || Array.isArray(body)) return res.status(400).json({ error: 'Invalid request body.' })
  if (Buffer.byteLength(JSON.stringify(body)) > MAX_BODY_BYTES) {
    return res.status(413).json({ error: 'Message is too large.' })
  }

  const ipHash = hashIp(getClientIp(req))
  if (hitMemoryLimit(ipHash)) {
    res.setHeader('Retry-After', '60')
    return res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' })
  }

  // Anti-spam. Bots get a fake "success" so they don't learn they were blocked.
  const { company, startedAt } = body
  const filledTooFast = typeof startedAt === 'number' && Date.now() - startedAt < MIN_FILL_TIME_MS
  if ((typeof company === 'string' && company.trim() !== '') || filledTooFast) {
    return res.status(200).json({ success: true })
  }

  const name = typeof body.name === 'string' ? clean(body.name) : body.name
  const email = typeof body.email === 'string' ? clean(body.email).toLowerCase() : body.email
  const message = typeof body.message === 'string' ? clean(body.message, { multiline: true }) : body.message

  const problem = validate({ name, email, message })
  if (problem) return res.status(400).json({ error: problem })

  if (!process.env.DATABASE_URL) {
    console.error('Contact form error: DATABASE_URL is not set')
    return res.status(500).json({ error: 'Something went wrong. Please try again later.' })
  }

  try {
    const sql = neon(process.env.DATABASE_URL)

    if (await hitDatabaseLimit(sql, ipHash)) {
      res.setHeader('Retry-After', '600')
      return res.status(429).json({ error: "You've sent a few messages already. Please try again later." })
    }

    // 1. Save the message, and record this send for rate limiting.
    await sql`INSERT INTO messages (name, email, message) VALUES (${name}, ${email}, ${message})`
    await sql`INSERT INTO contact_rate_limits (ip_hash) VALUES (${ipHash})`

    // 2. Email notification via Resend. The message is already saved, so an email
    //    failure is logged but does not fail the request.
    if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: process.env.CONTACT_EMAIL,
          reply_to: email,
          subject: `New portfolio message from ${name}`,
          text: `From: ${name} (${email})\n\n${message}`,
        }),
      })
      if (!resendResponse.ok) console.error('Resend error:', await resendResponse.text())
    }

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return res.status(500).json({ error: 'Something went wrong. Please try again later.' })
  }
}
