import { useState } from 'react'
import { qingming } from '../data/qingming'
import PageHeader, { SectionTitle } from '../components/PageHeader'
import { IconClock, IconPin, IconLantern } from '../components/icons'

const tipTypeStyle = {
  票务: 'text-ochre-600 bg-ochre-500/8',
  着装: 'text-celadon-600 bg-celadon-500/8',
  安全: 'text-ochre-500 bg-ochre-500/8',
  节奏: 'text-celadon-600 bg-celadon-500/8',
  补给: 'text-tea-600 bg-tea-500/8',
  返程: 'text-celadon-600 bg-celadon-500/8',
}

const spotTagStyle = {
  黄金机位: 'bg-ochre-500/15 text-ochre-600 border-ochre-500/25',
  古风: 'bg-celadon-500/12 text-celadon-600 border-celadon-500/25',
  意境: 'bg-tea-500/12 text-tea-600 border-tea-500/25',
  亲子: 'bg-ochre-500/12 text-ochre-500 border-ochre-500/25',
}

export default function Qingming() {
  const [tab, setTab] = useState('route')
  const tabs = [
    { id: 'route', label: '夜游动线' },
    { id: 'dream', label: '东京梦华' },
    { id: 'tips', label: '亲子贴士' },
  ]

  return (
    <div>
      <PageHeader title={qingming.title} subtitle={qingming.subtitle} accent="ochre" back={false} />

      {/* 夜色封面 */}
      <div className="relative h-44 overflow-hidden bg-gradient-to-b from-ink-800 via-ink-800/90 to-ochre-600/30">
        {/* 星点 */}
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
        {/* 灯笼 */}
        <div className="absolute top-6 left-6 text-ochre-400/40">
          <IconLantern className="w-10 h-10" />
        </div>
        <div className="absolute top-10 right-10 text-ochre-400/30">
          <IconLantern className="w-7 h-7" />
        </div>
        {/* 水面倒影线 */}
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

          {/* 夜游动线 */}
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
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 东京梦华详解 */}
          {tab === 'dream' && (
            <div className="space-y-3">
              <div className="card p-4 bg-gradient-to-br from-ink-800/95 to-ochre-600/40 border-ochre-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <IconLantern className="w-5 h-5 text-ochre-400" />
                  <h3 className="font-serif text-base text-rice-100">{qingming.dreamShow.name}</h3>
                </div>
                <p className="text-xs text-rice-200/80 leading-relaxed">{qingming.dreamShow.desc}</p>
                <div className="flex items-center gap-4 mt-3 text-[11px] text-rice-200/60">
                  <span className="flex items-center gap-1">
                    <IconClock className="w-3 h-3" /> {qingming.dreamShow.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <IconPin className="w-3 h-3" /> {qingming.dreamShow.location}
                  </span>
                </div>
              </div>
              <div className="card p-4">
                <p className="font-serif text-sm text-ink-800 mb-2.5">观演贴士</p>
                <div className="space-y-2">
                  {qingming.dreamShow.tips.map((t, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-ochre-500 text-xs mt-0.5">◆</span>
                      <p className="text-xs text-ink-700/70 leading-relaxed flex-1">{t}</p>
                    </div>
                  ))}
                </div>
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

        {/* 拍照机位 */}
        <section>
          <SectionTitle sub="夜色阑珊，留影汴京">拍照机位</SectionTitle>
          <div className="grid grid-cols-2 gap-3">
            {qingming.photoSpots.map((s) => (
              <div key={s.name} className="card p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-serif text-sm text-ink-800">{s.name}</p>
                </div>
                <p className="text-[11px] text-ink-700/55 mt-1 leading-relaxed">{s.desc}</p>
                <span className={`inline-block mt-2 text-[10px] px-1.5 py-0.5 rounded border font-serif ${spotTagStyle[s.tag]}`}>
                  {s.tag}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 夜市小吃 */}
        <section>
          <SectionTitle sub="灯火市井，人间烟火">夜市小吃</SectionTitle>
          <div className="space-y-2.5">
            {qingming.food.map((f) => (
              <div key={f.name} className="card p-3.5 flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-sm text-ink-800">{f.name}</p>
                  <p className="text-[11px] text-ink-700/55 mt-0.5">{f.desc}</p>
                </div>
                <span className="seal-ochre shrink-0 ml-2">{f.tag}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
