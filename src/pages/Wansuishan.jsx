import { useState } from 'react'
import { wansuishan } from '../data/wansuishan'
import PageHeader, { SectionTitle } from '../components/PageHeader'
import { IconStar } from '../components/icons'

const tipTypeStyle = {
  排队: 'text-ochre-600 bg-ochre-500/8',
  节奏: 'text-celadon-600 bg-celadon-500/8',
  心态: 'text-tea-600 bg-tea-500/8',
  孩子: 'text-ochre-500 bg-ochre-500/8',
  防暑: 'text-ochre-600 bg-ochre-500/8',
  补给: 'text-celadon-600 bg-celadon-500/8',
}

function Stars({ level }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <IconStar key={n} className="w-3.5 h-3.5" filled={n <= level} style={{ color: n <= level ? '#C2724F' : '#E3DAC8' }} />
      ))}
    </div>
  )
}

export default function Wansuishan() {
  const [tab, setTab] = useState('decisions')
  const tabs = [
    { id: 'decisions', label: '决策卡片' },
    { id: 'route', label: '三日节奏' },
    { id: 'tips', label: '现场贴士' },
  ]

  return (
    <div>
      <PageHeader title={wansuishan.title} subtitle={wansuishan.subtitle} accent="tea" back={false} />

      {/* 封面图 */}
      <div className="relative h-36 overflow-hidden bg-gradient-to-br from-tea-500/20 via-celadon-400/10 to-rice-200">
        <svg className="absolute inset-0 w-full h-full text-tea-600/20" viewBox="0 0 400 160" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M0 140 L60 80 L100 110 L150 50 L200 100 L250 40 L300 90 L350 60 L400 100 L400 160 L0 160Z" />
          <path d="M0 140 L60 80 L100 110" />
          <path d="M150 50 L200 100 L250 40" />
        </svg>
        <svg className="absolute top-4 right-6 w-16 h-16 text-ochre-500/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="m3 20 6-10 4 6 2-3 6 7Z" />
        </svg>
        <div className="absolute bottom-3 left-5 right-5">
          <p className="font-serif text-2xl text-ink-800 drop-shadow-sm">{wansuishan.title}</p>
          <p className="text-xs text-ink-700/60 font-serif mt-0.5">{wansuishan.subtitle}</p>
        </div>
      </div>

      <div className="px-4 pt-5 pb-6 space-y-6">
        {/* 基本信息 */}
        <section className="card p-4">
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {Object.entries(wansuishan.info).map(([k, v]) => (
              <div key={k} className={v.length > 12 ? 'col-span-2' : ''}>
                <p className="text-[11px] text-tea-600 font-serif">{k}</p>
                <p className="text-xs text-ink-700/80 mt-0.5 leading-relaxed">{v}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 标签切换 */}
        <section>
          <div className="flex gap-2 mb-4 bg-rice-200/50 p-1 rounded-xl">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 py-2 rounded-lg text-xs font-serif transition-all ${
                  tab === t.id ? 'bg-rice-50 text-ink-800 shadow-card' : 'text-ink-700/50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* 决策卡片 */}
          {tab === 'decisions' && (
            <div className="space-y-3">
              {wansuishan.decisions.map((d) => (
                <div key={d.name} className="card p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-serif text-base text-ink-800">{d.name}</span>
                        <span className="seal-tea text-[10px]">{d.priority}</span>
                      </div>
                      <p className="text-[11px] text-ink-700/50 mt-1">{d.type}</p>
                    </div>
                    <Stars level={d.level} />
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-serif ${
                      d.level === 5 ? 'bg-ochre-500/15 text-ochre-600 border border-ochre-500/25' : 'bg-celadon-500/12 text-celadon-600 border border-celadon-500/25'
                    }`}>
                      {d.advice}
                    </span>
                  </div>
                  <div className="mt-3 rounded-lg bg-rice-200/40 p-2.5">
                    <p className="text-[11px] text-ink-700/70 leading-relaxed">
                      <span className="text-ochre-600 font-serif">规则 »</span> {d.rule}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 三日节奏 */}
          {tab === 'route' && (
            <div className="relative pl-2">
              <div className="absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-tea-400/60 to-tea-300/20" />
              <div className="space-y-3">
                {wansuishan.route.map((r, i) => (
                  <div key={i} className="relative pl-10">
                    <div className="absolute left-[16px] top-3 w-3 h-3 rounded-full bg-tea-400 border-2 border-rice-50 z-10" />
                    <div className="card p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-xs text-tea-600">{r.time}</span>
                        <span className="text-[10px] text-ink-700/30 font-serif">第{i + 1}步</span>
                      </div>
                      <p className="font-serif text-sm text-ink-800 mt-1">{r.title}</p>
                      <p className="text-xs text-ink-700/55 mt-1 leading-relaxed">{r.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 现场贴士 */}
          {tab === 'tips' && (
            <div className="space-y-2.5">
              {wansuishan.tips.map((t, i) => (
                <div key={i} className="card p-3.5 flex gap-3">
                  <span className={`text-[10px] px-2 py-0.5 rounded font-serif h-fit shrink-0 ${tipTypeStyle[t.type] || 'text-ink-700/50 bg-rice-200/60'}`}>
                    {t.type}
                  </span>
                  <p className="text-xs text-ink-700/70 leading-relaxed flex-1">{t.text}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
