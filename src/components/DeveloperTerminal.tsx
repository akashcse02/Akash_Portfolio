import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Terminal as TerminalIcon, X } from 'lucide-react'
import type { Project } from '../data'

type Line = { kind: 'input' | 'output' | 'error'; text: string }
type Props = { open: boolean; onClose: () => void; projects: Project[]; lang: 'en' | 'bn' }

const helpText = 'Available commands: help, about, projects, skills, contact, github, clear, exit'

export default function DeveloperTerminal({ open, onClose, projects, lang }: Props) {
  const [value, setValue] = useState('')
  const [lines, setLines] = useState<Line[]>([{ kind: 'output', text: 'AKASH.ISLAM interactive terminal · v1.0.0' }, { kind: 'output', text: 'Type "help" to explore this portfolio.' }])
  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 80)
  }, [open])
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [lines])
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open, onClose])

  const runCommand = (raw: string) => {
    const command = raw.trim().toLowerCase()
    if (!command) return
    const inputLine: Line = { kind: 'input', text: `visitor@akash:~$ ${raw}` }
    if (command === 'clear') { setLines([]); return }
    if (command === 'exit') { onClose(); return }
    let output: string[]
    switch (command) {
      case 'help': output = [helpText]; break
      case 'about': output = ['Md. Akash Islam', 'CSE · Pundra University of Science and Technology', 'Full-Stack Web Developer · React / Node.js · Android']; break
      case 'projects': output = projects.map(project => `${project.number}  ${project.title} — ${project.category}`); break
      case 'skills': output = ['React · Vite · TypeScript · Tailwind CSS', 'Node.js · Express · MongoDB · Socket.IO', 'Kotlin · Jetpack Compose · MVVM · Room', 'IoT · GPS · Gemini API']; break
      case 'contact': output = ['Email: akashislamcse6644@gmail.com', 'WhatsApp: +8801785-039400', 'Use the contact section to send a message.']; break
      case 'github': output = ['GitHub: github.com/akashcse02', 'Opening the public GitHub profile…']; window.open('https://github.com/akashcse02', '_blank', 'noopener,noreferrer'); break
      default: output = [`Command not found: ${raw}`, 'Type "help" to see the available commands.']
    }
    setLines(current => [...current, inputLine, ...output.map(text => ({ kind: command === 'help' || command === 'about' || command === 'projects' || command === 'skills' || command === 'contact' || command === 'github' ? 'output' as const : 'error' as const, text }))])
  }

  const submit = (event: FormEvent) => { event.preventDefault(); runCommand(value); setValue('') }
  if (!open) return null

  return <div className="terminal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <section className="terminal-window" role="dialog" aria-modal="true" aria-label="Interactive developer terminal">
      <header className="terminal-titlebar"><div className="terminal-lights"><i/><i/><i/></div><span><TerminalIcon size={14}/> AKASH.ISLAM / TERMINAL</span><button onClick={onClose} aria-label="Close terminal"><X size={17}/></button></header>
      <div className="terminal-body"><div className="terminal-welcome"><span>PORTFOLIO SHELL</span><strong>{lang === 'bn' ? 'স্বাগতম, explore করুন।' : 'Welcome, explore the portfolio.'}</strong></div>
        {lines.map((line, index) => <div className={`terminal-line ${line.kind}`} key={`${index}-${line.text}`}><span>{line.text}</span></div>)}
        <form onSubmit={submit} className="terminal-input-row"><span>visitor@akash:~$</span><input ref={inputRef} value={value} onChange={event => setValue(event.target.value)} autoComplete="off" spellCheck={false} aria-label="Terminal command"/><button type="submit" aria-label="Run command"><ArrowUpRight size={16}/></button></form><div ref={bottomRef}/>
      </div>
      <footer className="terminal-footer"><span>TRY: help · projects · skills · contact</span><span>ESC TO CLOSE</span></footer>
    </section>
  </div>
}
