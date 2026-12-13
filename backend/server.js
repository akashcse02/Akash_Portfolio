import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import nodemailer from 'nodemailer'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = Number(process.env.PORT || 4000)
const JWT_SECRET = process.env.JWT_SECRET || ''
const jwtReady = JWT_SECRET.length >= 32 && !/(CHANGE_THIS|YOUR_|REPLACE_ME)/i.test(JWT_SECRET)
const origins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map(value => value.trim())

app.disable('x-powered-by')
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({ origin(origin, callback) { if (!origin || origins.includes(origin)) return callback(null, true); return callback(new Error('Origin not allowed by CORS.')) }, credentials: true }))
app.use(express.json({ limit: '32kb' }))
app.use('/api/admin/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: 'draft-7', legacyHeaders: false, message: { message: 'Too many login attempts. Please try again later.' } }))
app.use('/api/contact', rateLimit({ windowMs: 60 * 60 * 1000, limit: 8, standardHeaders: 'draft-7', legacyHeaders: false, message: { message: 'Too many messages. Please try again later.' } }))
app.use('/api/assistant', rateLimit({ windowMs: 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false, message: { message: 'Please slow down and try again shortly.' } }))

const projectSchema = new mongoose.Schema({
  number: { type: String, default: '99' }, title: { type: String, required: true, trim: true, maxlength: 100 }, titleBn: String,
  subtitle: { type: String, default: '', maxlength: 180 }, subtitleBn: String,
  category: { type: String, default: 'Web Project', maxlength: 80 }, categoryBn: String,
  description: { type: String, required: true, maxlength: 1600 }, descriptionBn: String,
  stack: { type: [String], default: [] }, features: { type: [String], default: [] }, featuresBn: [String],
  image: { type: String, default: '/assets/previews/pub-bus-tracer.svg' }, status: { type: String, default: 'In development' }, statusBn: String,
  challenge: String, challengeBn: String, approach: String, approachBn: String, architecture: [String], role: String, roleBn: String, repository: String,
}, { timestamps: true, strict: true })
projectSchema.index({ number: 1 })
const Project = mongoose.model('Project', projectSchema)

const adminSchema = new mongoose.Schema({ email: { type: String, unique: true, required: true, lowercase: true, trim: true }, passwordHash: { type: String, required: true } }, { timestamps: true })
const Admin = mongoose.model('Admin', adminSchema)

const messageSchema = new mongoose.Schema({ name: { type: String, required: true, maxlength: 100 }, email: { type: String, required: true, maxlength: 180 }, subject: { type: String, required: true, maxlength: 180 }, message: { type: String, required: true, maxlength: 5000 }, read: { type: Boolean, default: false } }, { timestamps: true })
const ContactMessage = mongoose.model('ContactMessage', messageSchema)

const dbReady = () => mongoose.connection.readyState === 1
const requireDb = (req, res, next) => { if (!dbReady()) return res.status(503).json({ message: 'Database is not connected. Configure MONGO_URI in backend/.env.' }); next() }
const requireAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : ''
    if (!token || !jwtReady) return res.status(401).json({ message: 'Authentication is not configured. Set a private JWT_SECRET in backend/.env.' })
    const payload = jwt.verify(token, JWT_SECRET)
    const admin = await Admin.findById(payload.sub).select('_id email')
    if (!admin) return res.status(401).json({ message: 'Admin session is no longer valid.' })
    req.admin = admin
    next()
  } catch { return res.status(401).json({ message: 'Invalid or expired admin session.' }) }
}
const cleanString = value => typeof value === 'string' ? value.trim() : ''
const cleanList = value => Array.isArray(value) ? value.map(item => cleanString(item)).filter(Boolean).slice(0, 40) : []

app.get('/api/health', (req, res) => res.json({ status: 'ok', database: dbReady() ? 'connected' : 'disconnected', timestamp: new Date().toISOString() }))

app.get('/api/projects', requireDb, async (req, res, next) => {
  try { const projects = await Project.find().sort({ number: 1, createdAt: 1 }).lean(); res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300'); res.json({ projects }) }
  catch (error) { next(error) }
})

app.post('/api/contact', requireDb, async (req, res, next) => {
  try {
    const name = cleanString(req.body.name), email = cleanString(req.body.email), subject = cleanString(req.body.subject), message = cleanString(req.body.message)
    if (!name || !email || !subject || !message) return res.status(400).json({ message: 'Please complete every field.' })
    if (name.length > 100 || email.length > 180 || subject.length > 180 || message.length > 5000) return res.status(400).json({ message: 'One or more fields exceed the allowed length.' })
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please provide a valid email address.' })
    const saved = await ContactMessage.create({ name, email, subject, message })
    let emailSent = false
    let emailNote = 'SMTP is not configured, so no email notification was sent.'
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.CONTACT_TO) {
      try {
        const transport = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 465), secure: String(process.env.SMTP_SECURE || 'true') === 'true', auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } })
        await transport.sendMail({ from: process.env.CONTACT_FROM || process.env.SMTP_USER, to: process.env.CONTACT_TO, replyTo: email, subject: `[Portfolio] ${subject}`, text: `New portfolio message\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}` })
        emailSent = true
        emailNote = 'Email notification sent.'
      } catch (mailError) {
        console.error('SMTP notification failed:', mailError.message)
        emailNote = 'Message saved, but the SMTP notification could not be sent. Check SMTP settings.'
      }
    }
    res.status(201).json({ message: emailSent ? 'Message saved and email notification sent.' : emailNote, emailSent, id: saved._id })
  } catch (error) { next(error) }
})

const fallbackAssistant = (message, language = 'en') => {
  const q = message.toLowerCase()
  const bn = language === 'bn'
  if (/project|প্রজেক্ট|কাজ/.test(q)) return bn ? 'Akash-এর উল্লেখযোগ্য প্রজেক্ট: PUB Bus Tracer, Pundra Bus Tracker, RangBazaar, Thikana এবং উন্নয়নাধীন AM Chat Love। বিস্তারিত Projects section-এ রয়েছে।' : 'Akash’s featured projects are PUB Bus Tracer, Pundra Bus Tracker, RangBazaar, Thikana and AM Chat Love (in development). See the Projects section for details.'
  if (/skill|technology|tech stack|দক্ষতা|প্রযুক্তি/.test(q)) return bn ? 'তাঁর ব্যবহৃত প্রযুক্তির মধ্যে React, Vite, TypeScript, Node.js, Express, MongoDB, Socket.IO, Kotlin, Jetpack Compose, MVVM, GPS ও Gemini API রয়েছে।' : 'His listed technologies include React, Vite, TypeScript, Node.js, Express, MongoDB, Socket.IO, Kotlin, Jetpack Compose, MVVM, GPS and Gemini API.'
  if (/education|university|cgpa|শিক্ষা|বিশ্ববিদ্যালয়/.test(q)) return bn ? 'Akash পুন্ড্রা ইউনিভার্সিটি অব সায়েন্স অ্যান্ড টেকনোলজিতে Computer Science & Engineering পড়েছেন। CV-তে CGPA 3.38 উল্লেখ আছে।' : 'Akash studied Computer Science & Engineering at Pundra University of Science and Technology. His supplied CV lists a CGPA of 3.38.'
  if (/contact|email|whatsapp|যোগাযোগ/.test(q)) return 'Email: akashislamcse6644@gmail.com · WhatsApp: +8801785-039400'
  if (/creative|story|kung|black magic|সৃজনশীল|গল্প/.test(q)) return bn ? 'Akash-এর creative work-এর মধ্যে Kung Fu Hostel (৬০টি scene) এবং The Mystery of Black Magic রয়েছে। Storyboarding, AI image/video prompt writing ও character consistency নিয়ে কাজ করেন।' : 'Akash’s creative work includes Kung Fu Hostel (60 scenes) and The Mystery of Black Magic, with storyboarding, AI image/video prompt writing and character consistency.'
  return bn ? 'আমি Akash-এর portfolio-তে প্রকাশিত তথ্যের ভিত্তিতে উত্তর দিই। আপনি তাঁর প্রজেক্ট, প্রযুক্তি, শিক্ষা, creative work অথবা যোগাযোগ সম্পর্কে জানতে পারেন।' : 'I can answer using information published in Akash’s portfolio. Ask about his projects, technology stack, education, creative work or contact details.'
}

app.post('/api/assistant', async (req, res) => {
  const message = cleanString(req.body.message)
  const language = req.body.language === 'bn' ? 'bn' : 'en'
  if (!message || message.length > 1200) return res.status(400).json({ message: 'Please enter a message up to 1,200 characters.' })
  if (!process.env.GEMINI_API_KEY) return res.json({ reply: fallbackAssistant(message, language), mode: 'portfolio-knowledge-fallback' })
  try {
    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash'
    const system = `You are the portfolio assistant for Md. Akash Islam. Answer only from these facts. He is a CSE student at Pundra University of Science and Technology (CV lists CGPA 3.38). His listed projects: PUB Bus Tracer (React, Node, Express, MongoDB, Socket.IO, ESP32 + NEO-6M GPS; four roles; Bangla/English), Pundra Bus Tracker (Kotlin, Jetpack Compose, MVVM, Room, Gemini API), RangBazaar (buyer/seller marketplace), Thikana (property marketplace concept), AM Chat Love (in development). Skills listed include React, Vite, JavaScript, TypeScript, Node.js, Express, MongoDB, Kotlin, Jetpack Compose, MVVM, GPS, Socket.IO, Google Maps API and Gemini API. Creative works include Kung Fu Hostel (60 scenes) and The Mystery of Black Magic. Contact: akashislamcse6644@gmail.com, WhatsApp +8801785-039400. Do not invent employment history, live demos, project metrics, awards or statistics. If unknown, say so. Reply in ${language === 'bn' ? 'Bangla' : 'English'}, concise and helpful.`
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text: message }] }], generationConfig: { temperature: 0.35, maxOutputTokens: 320 } }), signal: AbortSignal.timeout(18000) })
    const data = await response.json()
    if (!response.ok) throw new Error(data.error?.message || 'Gemini request failed')
    const reply = data.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('').trim()
    res.json({ reply: reply || fallbackAssistant(message, language), mode: 'gemini' })
  } catch (error) {
    console.error('Assistant error:', error.message)
    res.json({ reply: fallbackAssistant(message, language), mode: 'portfolio-knowledge-fallback' })
  }
})

app.post('/api/admin/login', requireDb, async (req, res) => {
  try {
    const email = cleanString(req.body.email).toLowerCase(), password = typeof req.body.password === 'string' ? req.body.password : ''
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' })
    const admin = await Admin.findOne({ email })
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) return res.status(401).json({ message: 'Incorrect email or password.' })
    if (!jwtReady) return res.status(500).json({ message: 'Set a private random JWT_SECRET of at least 32 characters in backend/.env.' })
    const token = jwt.sign({ sub: admin._id.toString(), email: admin.email }, JWT_SECRET, { expiresIn: '8h', issuer: 'akash-portfolio' })
    res.json({ token, admin: { email: admin.email } })
  } catch (error) { res.status(500).json({ message: 'Unable to sign in.' }) }
})

app.get('/api/admin/me', requireDb, requireAuth, (req, res) => res.json({ admin: { email: req.admin.email } }))
app.get('/api/admin/projects', requireDb, requireAuth, async (req, res, next) => { try { res.json({ projects: await Project.find().sort({ number: 1 }).lean() }) } catch (error) { next(error) } })
app.post('/api/admin/projects', requireDb, requireAuth, async (req, res, next) => {
  try {
    const payload = { ...req.body, title: cleanString(req.body.title), description: cleanString(req.body.description), stack: cleanList(req.body.stack), features: cleanList(req.body.features) }
    if (!payload.title || !payload.description) return res.status(400).json({ message: 'Project title and description are required.' })
    delete payload._id; delete payload.__v
    const project = await Project.create(payload)
    res.status(201).json({ project })
  } catch (error) { next(error) }
})
app.put('/api/admin/projects/:id', requireDb, requireAuth, async (req, res, next) => {
  try {
    const payload = { ...req.body, title: cleanString(req.body.title), description: cleanString(req.body.description), stack: cleanList(req.body.stack), features: cleanList(req.body.features) }
    delete payload._id; delete payload.__v; delete payload.createdAt; delete payload.updatedAt
    const project = await Project.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true })
    if (!project) return res.status(404).json({ message: 'Project not found.' })
    res.json({ project })
  } catch (error) { next(error) }
})
app.delete('/api/admin/projects/:id', requireDb, requireAuth, async (req, res, next) => { try { const project = await Project.findByIdAndDelete(req.params.id); if (!project) return res.status(404).json({ message: 'Project not found.' }); res.json({ message: 'Project deleted.' }) } catch (error) { next(error) } })
app.get('/api/admin/messages', requireDb, requireAuth, async (req, res, next) => { try { const messages = await ContactMessage.find().sort({ createdAt: -1 }).limit(100).lean(); res.json({ messages }) } catch (error) { next(error) } })
app.patch('/api/admin/messages/:id/read', requireDb, requireAuth, async (req, res, next) => { try { const message = await ContactMessage.findByIdAndUpdate(req.params.id, { read: true }, { new: true }); if (!message) return res.status(404).json({ message: 'Message not found.' }); res.json({ message }) } catch (error) { next(error) } })

app.use((error, req, res, next) => {
  console.error(error)
  if (res.headersSent) return next(error)
  res.status(error.status || 500).json({ message: process.env.NODE_ENV === 'production' ? 'Something went wrong. Please try again.' : (error.message || 'Server error.') })
})

async function connectDatabase() {
  if (!process.env.MONGO_URI) { console.warn('MONGO_URI is not set. Database-backed features are disabled.'); return }
  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
    console.log('MongoDB connected.')
    const seedPath = path.join(__dirname, 'data', 'projects.json')
    const seedProjects = JSON.parse(await readFile(seedPath, 'utf8'))
    const count = await Project.countDocuments()
    if (count === 0) { await Project.insertMany(seedProjects); console.log(`Seeded ${seedProjects.length} portfolio projects.`) }
    const adminEmail = cleanString(process.env.ADMIN_EMAIL).toLowerCase()
    const adminPassword = process.env.ADMIN_PASSWORD || ''
    if (adminEmail && !adminEmail.endsWith('@example.com') && adminPassword.length >= 12 && !/(CHANGE_THIS|YOUR_|REPLACE_ME)/i.test(adminPassword)) {
      const existing = await Admin.findOne({ email: adminEmail })
      if (!existing) { await Admin.create({ email: adminEmail, passwordHash: await bcrypt.hash(adminPassword, 12) }); console.log(`Admin account created for ${adminEmail}.`) }
    } else { console.warn('Admin account not seeded. Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters).') }
  } catch (error) { console.error('MongoDB connection failed:', error.message) }
}

if (!jwtReady) console.warn('WARNING: Set a private random JWT_SECRET of at least 32 characters before using admin login.')
await connectDatabase()
app.listen(PORT, () => console.log(`Akash portfolio API listening on http://localhost:${PORT}`))
