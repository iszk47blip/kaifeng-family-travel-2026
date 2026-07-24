import { useState, useEffect } from 'react'
import { checklist } from '../data/tripInfo'
import PageHeader from '../components/PageHeader'
import { IconCheck } from '../components/icons'

const STORAGE_KEY = 'kaifeng-checklist'

export default function Checklist() {
  const [checked, setChecked] = useState({})

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setChecked(JSON.parse(saved))
    } catch (e) { /* ignore */ }
  }, [])

  const toggle = (key) => {
    setChecked((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch (e) { /* ignore */ }
      return next
    })
  }

  const allItems = Object.entries(checklist).flatMap(([cat, items]) =>
    items.map((item) => ({ cat, item, key: `${cat}-${item}` }))
  )
  const doneCount = allItems.filter((i) => checked[i.key]).length
  const progress = Math.round((doneCount / allItems.length) * 100)

  return (
    <div>
      <PageHeader title="行李清单" subtitle="出行装备核对" accent="celadon" back />

      <div className="px-4 pt-5 pb-6 space-y-5">
        {/* 进度条 */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-serif text-sm text-ink-800">打包进度</span>
            <span className="font-serif text-sm text-celadon-600 tabular-nums">{doneCount}/{allItems.length}</span>
          </div>
          <div className="h-2 rounded-full bg-rice-200/70 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-celadon-400 to-celadon-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[11px] text-ink-700/45 mt-2 text-right">{progress}% 已打包</p>
        </div>

        {/* 分类清单 */}
        {Object.entries(checklist).map(([category, items]) => (
          <section key={category}>
            <h2 className="section-title text-base mb-3">{category}</h2>
            <div className="space-y-2">
              {items.map((item) => {
                const key = `${category}-${item}`
                const isChecked = checked[key]
                return (
                  <button
                    key={key}
                    onClick={() => toggle(key)}
                    className="card-pressable p-3.5 w-full text-left flex items-center gap-3"
                  >
                    <span className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all ${
                      isChecked
                        ? 'bg-celadon-500 border-celadon-500 text-rice-50'
                        : 'border-rice-300 bg-rice-50/50'
                    }`}>
                      {isChecked && <IconCheck className="w-4 h-4" />}
                    </span>
                    <span className={`font-serif text-sm transition-all ${
                      isChecked ? 'text-ink-700/40 line-through' : 'text-ink-800'
                    }`}>
                      {item}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
