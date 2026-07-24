import { useState } from 'react'
import { qingming } from '../data/qingming'
import PageHeader, { SectionTitle } from '../components/PageHeader'
import { IconLantern } from '../components/icons'

const tipTypeStyle = {
  排队: 'text-ochre-600 bg-ochre-500/8',
  节奏: 'text-celadon-600 bg-celadon-500/8',
  着装: 'text-celadon-600 bg-celadon-500/8',
  安全: 'text-ochre-500 bg-ochre-500/8',
}

export default function Qingming() {
  const [tab, setTab] = useState('route')
  const tabs = [
    { id: 'route', label: '夜游路线' },
    { id: 'tips', label: '亲子贴士' },
  ]

  return (
    <div>
      <PageHeader title={qingming.title} subtitle={qingming.subtitle} accent="ochre" back={false} />

      {/* 夜色封面 */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-b from-ink-800 via-ink-800/90 to-ochre-600/30">
        <div className="absolute inset-0">
          {[...Array(18)].map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-rice-100/70"
              style={{
                top: `${(i * 37) % 60}%`,
                left: `${(i * 53) % 95}%`,
                width: i % 4 === 0 ? '2px' : '1.5px',
                height: i % 4 === 0 ? '2px' : '1.5px',
                opacity: 0.3 + (i % 5) * 0.12,
              }}
            />
          ))}
        </div>
        <div className="absolute top-6 left-6 text-ochre-400/40">
          <IconLantern className="w-10 h-10" />
        </div>
        <div className="absolute top-10 right-10 text-ochre-400/30">
          <IconLantern className="w-7 h-7" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-ochre-600/20 to-transparent" />
        <svg className="absolute bottom-0 left-0 w-full h-8 text-ochre-400/20" viewBox="0 0 400 40" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M0 20 Q50 10 100 20 T200 20 T300 20 T400 20" />
          <path d="M0 30 Q50 22 100 30 T200 30 T300 30 T400 30" />
        </svg>
        <div className="absolute bottom-4 left-5 right-5">
          <p className="font-serif text-2xl text-rice-100 drop-shadow">{qingming.title}</p>
          <p className="text-xs text-rice-200/70 font-serif mt-0.5">{qingming.subtitle}</p>
        </div>
      </div>

      <div className="px-4 pt-5 pb-6 space-y-6">
        {/* 基本信息 */}
        <section className="card p-4">
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {Object.entries(qingming.info).map(([k, v]) => (
              <div key={k} className={v.length > 14 ? 'col-span-2' : ''}>
                <p className="text-[11px] text-ochre-600 font-serif">{k}</p>
                <p className="text-xs text-ink-700/80 mt-0.5 leading-relaxed">{v}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 亮点 */}
        <section>
          <SectionTitle>夜游亮点</SectionTitle>
          <div className="grid grid-cols-2 gap-3">
            {qingming.highlights.map((h) => (
              <div key={h.title} className="card p-3.5">
                <div className="text-2xl mb-1.5">{h.icon}</div>
                <p className="font-serif text-sm text-ink-800">{h.title}</p>
                <p className="text-[11px] text-ink-700/55 mt-1 leading-relaxed">{h.desc}</p>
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

          {/* 夜游路线 - 重点展示 */}
          {tab === 'route' && (
            <div className="relative pl-2">
              <div className="absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-ochre-500/50 to-ochre-400/15" />
              <div className="space-y-3">
                {qingming.route.map((r, i) => (
                  <div key={i} className="relative pl-10">
                    <div className="absolute left-[15px] top-3 w-4 h-4 rounded-full bg-ochre-400/20 border-2 border-ochre-500 z-10 flex items-center justify-center">
                      <span className="w-1 h-1 rounded-full bg-ochre-500" />
                    </div>
                    <div className="card p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-sm text-ochre-600 tabular-nums">{r.time}</span>
                        <span className="text-[10px] text-ink-700/30 font-serif">第{i + 1}站</span>
                      </div>
                      <p className="font-serif text-sm text-ink-800 mt-1">{r.title}</p>
                      <p className="text-xs text-ink-700/55 mt-1 leading-relaxed">{r.desc}</p>
                      {r.tip && (
                        <p className="text-[11px] text-ochre-600/80 mt-2 flex items-start gap-1">
                          <span className="shrink-0">»</span>
                          <span>{r.tip}</span>
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 亲子贴士 */}
          {tab === 'tips' && (
            <div className="space-y-2.5">
              {qingming.tips.map((t, i) => (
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
