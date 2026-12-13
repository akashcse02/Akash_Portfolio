import { useState, type FormEvent } from 'react'
import { Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react'

type ChatMessage = { role: 'user' | 'assistant'; text: string }
const API = import.meta.env.VITE_API_URL || ''

export default function PortfolioAssistant({ lang }: { lang: 'en' | 'bn' }) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: 'assistant', text: lang === 'bn' ? 'হ্যালো! আমি Akash-এর Portfolio Assistant। তাঁর প্রজেক্ট, দক্ষতা বা যোগাযোগের তথ্য সম্পর্কে জিজ্ঞাসা করতে পারেন।' : 'Hi! I’m Akash’s portfolio assistant. Ask me about projects, skills, education or contact details.' }])

  const send = async (event: FormEvent) => {
    event.preventDefault()
    const prompt = value.trim()
    if (!prompt || busy) return
    const next = [...messages, { role: 'user' as const, text: prompt }]
    setMessages(next); setValue(''); setBusy(true)
    try {
      const response = await fetch(`${API}/api/assistant`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: prompt, language: lang }) })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.message || 'Assistant is temporarily unavailable.')
      setMessages(current => [...current, { role: 'assistant', text: data.reply || (lang === 'bn' ? 'দুঃখিত, উত্তর তৈরি করা যায়নি।' : 'Sorry, I could not prepare an answer.') }])
    } catch {
      const lower = prompt.toLowerCase()
      let reply = lang === 'bn' ? 'Akash একজন CSE শিক্ষার্থী ও Full-Stack Web Developer। তাঁর কাজ সম্পর্কে জানতে Projects, Skills অথবা CV section দেখুন।' : 'Akash is a CSE student and Full-Stack Web Developer. Explore the Projects, Skills and CV sections for verified details.'
      if (/project|প্রজেক্ট|কাজ/.test(lower)) reply = lang === 'bn' ? 'প্রধান প্রজেক্ট: PUB Bus Tracer, Pundra Bus Tracker, RangBazaar, Thikana এবং AM Chat Love (উন্নয়নাধীন)।' : 'Featured projects: PUB Bus Tracer, Pundra Bus Tracker, RangBazaar, Thikana and AM Chat Love (in development).'
      if (/skill|technology|দক্ষতা|টেকনোলজি/.test(lower)) reply = lang === 'bn' ? 'প্রযুক্তি: React, Vite, TypeScript, Node.js, Express, MongoDB, Kotlin, Jetpack Compose, MVVM, GPS ও Socket.IO।' : 'Technologies include React, Vite, TypeScript, Node.js, Express, MongoDB, Kotlin, Jetpack Compose, MVVM, GPS and Socket.IO.'
      if (/contact|email|যোগাযোগ/.test(lower)) reply = 'Email: akashislamcse6644@gmail.com · WhatsApp: +8801785-039400'
      setMessages(current => [...current, { role: 'assistant', text: reply }])
    } finally { setBusy(false) }
  }

  return <>
    <button className="assistant-launcher" onClick={() => setOpen(value => !value)} aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}>{open ? <X size={21}/> : <><MessageCircle size={19}/><span>{lang === 'bn' ? 'জিজ্ঞাসা করুন' : 'Ask about Akash'}</span><Sparkles size={15}/></>}</button>
    {open && <section className="assistant-panel" aria-label="Portfolio assistant"><header><div className="assistant-avatar"><Bot size={19}/></div><div><strong>Akash AI Assistant</strong><span><i/> {lang === 'bn' ? 'Portfolio সম্পর্কে প্রশ্ন করুন' : 'Ask about this portfolio'}</span></div><button onClick={() => setOpen(false)} aria-label="Close"><X size={17}/></button></header><div className="assistant-messages">{messages.map((message, index) => <div key={index} className={`assistant-message ${message.role}`}>{message.text}</div>)}{busy && <div className="assistant-message assistant typing">{lang === 'bn' ? 'উত্তর তৈরি হচ্ছে…' : 'Thinking…'}</div>}</div><form onSubmit={send}><input value={value} onChange={event => setValue(event.target.value)} placeholder={lang === 'bn' ? 'কিছু জিজ্ঞাসা করুন…' : 'Ask something…'} aria-label="Ask the portfolio assistant"/><button disabled={busy || !value.trim()} aria-label="Send message"><Send size={16}/></button></form><small>{lang === 'bn' ? 'উত্তরগুলো Portfolio-তে দেওয়া তথ্যের ভিত্তিতে তৈরি।' : 'Answers are based on the information published in this portfolio.'}</small></section>}
  </>
}
