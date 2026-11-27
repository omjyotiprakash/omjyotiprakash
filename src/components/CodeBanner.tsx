import { useEffect, useState } from 'react'

/* An animated "GIF" for the hero: an editor that types real full-stack
   snippets — React UI → Express API → MongoDB — one after another. */

type Tok = [string, string?]
type Snippet = { file: string; lang: string; lines: Tok[][] }

const k = 'text-pink-400' // keyword
const f = 'text-sky-300' // function / tag
const s = 'text-emerald-300' // string
const c = 'text-neutral-500' // comment
const v = 'text-amber-200' // variable / prop
const p = 'text-neutral-300' // punctuation

const snippets: Snippet[] = [
  {
    file: 'NoteCard.tsx',
    lang: 'React',
    lines: [
      [['// frontend · React + TypeScript', c]],
      [['export ', k], ['function ', k], ['NoteCard', f], ['({ ', p], ['note', v], [' }) {', p]],
      [['  const ', k], ['[saved, setSaved] ', v], ['= ', p], ['useState', f], ['(', p], ['false', k], [')', p]],
      [['  return ', k], ['<', p], ['article ', f], ['className', v], ['=', p], ['"card"', s], ['>', p]],
      [['    <', p], ['h3', f], ['>', p], ['{note.title}', v], ['</', p], ['h3', f], ['>', p]],
      [['    <', p], ['Button ', f], ['onClick', v], ['={', p], ['save', f], ['}>', p], ['Save', p], ['</', p], ['Button', f], ['>', p]],
      [['  </', p], ['article', f], ['>', p]],
      [['}', p]],
    ],
  },
  {
    file: 'notes.routes.js',
    lang: 'Express',
    lines: [
      [['// backend · Node.js + Express', c]],
      [['router', v], ['.', p], ['post', f], ['(', p], ["'/api/notes'", s], [', ', p], ['auth', v], [', ', p], ['async ', k], ['(req, res) ', v], ['=> {', p]],
      [['  const ', k], ['data ', v], ['= ', p], ['NoteSchema', f], ['.', p], ['parse', f], ['(req.body)', v]],
      [['  const ', k], ['note ', v], ['= ', p], ['await ', k], ['Note', f], ['.', p], ['create', f], ['({', p]],
      [['    ...', p], ['data', v], [', ', p], ['owner', v], [': req.user.id', v]],
      [['  })', p]],
      [['  res', v], ['.', p], ['status', f], ['(', p], ['201', k], [').', p], ['json', f], ['(note)', v]],
      [['})', p]],
    ],
  },
  {
    file: 'feed.query.js',
    lang: 'MongoDB',
    lines: [
      [['// database · MongoDB aggregation', c]],
      [['const ', k], ['feed ', v], ['= ', p], ['await ', k], ['Note', f], ['.', p], ['aggregate', f], ['([', p]],
      [['  { ', p], ['$match', v], [': { ', p], ['isPublic', v], [': ', p], ['true ', k], ['} },', p]],
      [['  { ', p], ['$sort', v], [': { ', p], ['createdAt', v], [': ', p], ['-1 ', k], ['} },', p]],
      [['  { ', p], ['$limit', v], [': ', p], ['20 ', k], ['},', p]],
      [['])', p]],
      [['// ✓ 20 docs · IXSCAN · 4ms', 'text-emerald-400']],
    ],
  },
]

const lineLen = (l: Tok[]) => l.reduce((n, t) => n + t[0].length, 0)

export function CodeBanner({ name }: { name: string }) {
  const [si, setSi] = useState(0)
  const [chars, setChars] = useState(0)
  const snip = snippets[si]
  const total = snip.lines.reduce((n, l) => n + lineLen(l) + 1, 0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setChars(total)
      return
    }
    if (chars < total) {
      const t = setTimeout(() => setChars((n) => n + 1), 28)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setSi((i) => (i + 1) % snippets.length)
      setChars(0)
    }, 2200)
    return () => clearTimeout(t)
  }, [chars, total])

  // Render only the characters typed so far.
  let left = chars
  let cursorLine = 0
  const rendered = snip.lines.map((line, li) => {
    if (left <= 0) return null
    cursorLine = li
    const out = line.map(([text, cls], ti) => {
      if (left <= 0) return null
      const part = text.slice(0, left)
      left -= part.length
      return (
        <span key={ti} className={cls}>
          {part}
        </span>
      )
    })
    left -= 1 // newline
    return out
  })

  return (
    <div className="absolute inset-0 overflow-hidden bg-neutral-950">
      {/* glow + grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.35),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(249,115,22,0.28),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />

      {/* stack pipeline */}
      <div className="absolute top-4 left-4 hidden items-center gap-1.5 font-mono text-[10px] sm:flex">
        {snippets.map((x, i) => (
          <span key={x.lang} className="flex items-center gap-1.5">
            <span
              className={
                'rounded-full border px-2 py-0.5 transition-colors duration-300 ' +
                (i === si
                  ? 'border-emerald-400/60 bg-emerald-400/10 text-emerald-300'
                  : 'border-white/10 text-neutral-500')
              }
            >
              {x.lang}
            </span>
            {i < snippets.length - 1 && <span className="text-neutral-600">→</span>}
          </span>
        ))}
      </div>

      {/* editor window */}
      <div className="absolute top-1/2 right-3 w-[78%] -translate-y-1/2 rounded-xl border border-white/10 bg-neutral-900/80 shadow-2xl backdrop-blur-sm sm:right-6 sm:w-[64%] md:top-[54%]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-amber-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-[10px] text-neutral-400 sm:text-xs">{snip.file}</span>
        </div>
        <pre className="h-[6.6rem] overflow-hidden px-3 py-2 font-mono text-[8px] leading-[1.55] sm:h-[11.5rem] sm:text-[11px] md:h-[13rem] md:text-xs">
          {rendered.map((r, i) =>
            r ? (
              <div key={`${si}-${i}`} className="flex whitespace-pre">
                <span className="mr-3 w-3 shrink-0 text-right text-neutral-600 select-none">{i + 1}</span>
                <span>
                  {r}
                  {i === cursorLine && (
                    <span className="ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] animate-pulse bg-emerald-300/90" />
                  )}
                </span>
              </div>
            ) : null,
          )}
        </pre>
      </div>

      <p className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 font-serif text-2xl whitespace-nowrap text-white/10 italic md:block">
        {name}
      </p>
    </div>
  )
}
