import { useState } from 'react'
import { wansuishan } from '../data/wansuishan'
import PageHeader, { SectionTitle } from '../components/PageHeader'
import { IconClock, IconPin, IconChevronRight } from '../components/icons'

const levelStyle = {
  必看: 'bg-ochre-500/15 text-ochre-600 border-ochre-500/25',
  推荐: 'bg-celadon-500/12 text-celadon-600 border-celadon-500/25',
  趣味: 'bg-tea-500/12 text-tea-600 border-tea-500/25',
  可选: 'bg-rice-300/50 text-ink-700/50 border-rice-300',
}

const tipTypeStyle = {
  防暑: 'text-ochre-600 bg-ochre-500/8',
  演出: 'text-celadon-600 bg-celadon-500/8',
  餐饮: 'text-tea-600 bg-tea-500/8',
  亲子: 'text-ochre-500 bg-ochre-500/8',
  补给: 'text-celadon-600 bg-celadon-500/8',
  拍照: 'text-tea-600 bg-tea-500/8',
}

export default function Wansuishan() {
  const [tab, setTab] = useState('route')
  const tabs = [
    { id: 'route', label: '推荐路线' },
    { id: 'shows', label: '必看演出' },
    { id: 'tips', label: '亲子贴士' },
  ]

  return (
    <div>
      <PageHeader title={wansuishan.title} subtitle={wansuishan.subtitle} accent="tea" back={false} />

      {/* 封面图 */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-tea-500/20 via-celadon-400/10 to-rice-200">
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
              <div key={k} className={k.length > 3 || v.length > 12 ? 'col-span-2' : ''}>
                <p className="text-[11px] text-tea-600 font-serif">{k}</p>
                <p className="text-xs text-ink-700/80 mt-0.5 leading-relaxed">{v}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 亮点 */}
        <section>
          <SectionTitle>亲子亮点</SectionTitle>
          <div className="grid grid-cols-2 gap-3">
            {wansuishan.highlights.map((h) => (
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

          {/* 推荐路线 */}
          {tab === 'route' && (
            <div className="relative pl-2">
              <div className="absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-tea-400/60 to-tea-300/20" />
              <div className="space-y-3">
                {wansuishan.route.map((r, i) => (
                  <div key={i} className="relative pl-10">
                    <div className="absolute left-[16px] top-3 w-3 h-3 rounded-full bg-tea-400 border-2 border-rice-50 z-10" />
                    <div className="card p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-sm text-tea-600 tabular-nums">{r.time}</span>
                        <span className="text-[10px] text-ink-700/30 font-serif">第{i + 1}站</span>
                      </div>
                      <p className="font-serif text-sm text-ink-800 mt-1">{r.title}</p>
                      <p className="text-xs text-ink-700/55 mt-1 leading-relaxed">{r.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 必看演出 */}
          {tab === 'shows' && (
            <div className="space-y-2.5">
              {wansuishan.shows.map((s, i) => (
                <div key={i} className="card p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-sm text-ink-800">{s.name}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded border font-serif ${levelStyle[s.level]}`}>
                          {s.level}
                        </span>
                      </div>
                      <p className="text-xs text-ink-700/55 mt-1 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-2 text-[11px] text-ink-700/50">
                    <span className="flex items-center gap-1">
                      <IconClock className="w-3 h-3 text-tea-500" />
                      {s.time} · {s.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <IconPin className="w-3 h-3 text-tea-500" />
                      {s.location}
                    </span>
                  </div>
                </div>
              ))}
              <p className="text-[11px] text-ink-700/40 text-center pt-1 font-serif">
                * 演出时刻以入园当日为准，请先领取演出单
              </p>
            </div>
          )}

          {/* 亲子贴士 */}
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

        {/* 餐饮推荐 */}
        <section>
          <SectionTitle>餐饮推荐</SectionTitle>
          <div className="space-y-2.5">
            {wansuishan.food.map((f) => (
              <div key={f.name} className="card p-3.5 flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-sm text-ink-800">{f.name}</p>
                  <p className="text-[11px] text-ink-700/55 mt-0.5">{f.desc}</p>
                </div>
                <span className="seal-tea shrink-0 ml-2">{f.tag}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
