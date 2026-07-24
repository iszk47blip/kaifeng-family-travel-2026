import { useState } from 'react'
import { pitfalls } from '../data/pitfalls'
import PageHeader from '../components/PageHeader'
import { IconChevronRight } from '../components/icons'

export default function Pitfalls() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <div>
      <PageHeader title={pitfalls.title} subtitle={pitfalls.subtitle} accent="tea" back />

      <div className="px-4 pt-5 pb-6 space-y-3">
        {pitfalls.items.map((item, i) => {
          const open = openIdx === i
          return (
            <div key={i} className="card overflow-hidden">
              <button
                onClick={() => setOpenIdx(open ? -1 : i)}
                className="w-full p-4 text-left flex items-center justify-between gap-3"
              >
                <span className="font-serif text-sm text-ink-800 flex-1">{item.q}</span>
                <IconChevronRight className={`w-4 h-4 text-ink-700/40 shrink-0 transition-transform ${open ? 'rotate-90' : ''}`} />
              </button>
              {open && (
                <div className="px-4 pb-4 -mt-1">
                  <div className="rounded-xl bg-tea-500/8 border border-tea-500/15 p-3.5">
                    <p className="text-xs text-ink-700/75 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        <div className="card p-4 bg-gradient-to-br from-tea-500/8 to-transparent border-tea-500/15 mt-5">
          <p className="font-serif text-sm text-ink-800 mb-1.5">核心原则</p>
          <p className="text-xs text-ink-700/60 leading-relaxed">
            三日票最大的价值是不焦虑。排队超过45分钟放弃，12:00-16:30 酒店休息，孩子体验优先。
          </p>
        </div>
      </div>
    </div>
  )
}
