import { useState } from 'react'
import { timeline, itemTypeMap } from '../data/timeline'
import PageHeader from '../components/PageHeader'
import { weatherIcons, IconPin } from '../components/icons'

export default function Timeline() {
  const [activeDay, setActiveDay] = useState(1)
  const day = timeline.find((d) => d.day === activeDay)
  const WeatherIcon = weatherIcons[day.weather.icon] || weatherIcons.sunny

  return (
    <div>
      <PageHeader title="每日行程" subtitle="6天5晚 · 汴京之旅" accent="celadon" back={false} />

      {/* 日期选择 - 横向滚动 */}
      <div className="sticky top-[calc(57px+env(safe-area-inset-top))] z-30 bg-rice-100/85 backdrop-blur-md border-b border-rice-200/60">
        <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar">
          {timeline.map((d) => {
            const active = d.day === activeDay
            return (
              <button
                key={d.day}
                onClick={() => setActiveDay(d.day)}
                className={`shrink-0 flex flex-col items-center px-3.5 py-2 rounded-xl border transition-all ${
                  active
                    ? 'bg-celadon-600 text-rice-50 border-celadon-600 shadow-card'
                    : 'bg-rice-50/60 text-ink-700/60 border-rice-200'
                }`}
              >
                <span className="text-[10px] font-serif opacity-80">{d.weekday}</span>
                <span className="font-serif text-sm mt-0.5">{d.date}</span>
                <span className={`text-[10px] mt-0.5 ${active ? 'opacity-80' : 'text-ink-700/40'}`}>D{d.day}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="px-4 pt-5 pb-6">
        {/* 当日概要 */}
        <div className="card p-4 mb-5 bg-gradient-to-br from-celadon-600/8 to-transparent">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-ochre-500 font-serif">Day {day.day} · {day.date} {day.weekday}</p>
              <h2 className="font-serif text-xl text-ink-800 mt-1">{day.title}</h2>
              <p className="text-xs text-ink-700/60 mt-1 font-serif">{day.subtitle}</p>
            </div>
            <div className="flex flex-col items-center gap-0.5 ml-3 shrink-0">
              <WeatherIcon className="w-5 h-5 text-ochre-500" />
              <span className="font-serif text-sm text-ink-800">{day.weather.temp}</span>
              <span className="text-[10px] text-ink-700/50">{day.weather.desc}</span>
            </div>
          </div>
        </div>

        {/* 时间线 */}
        <div className="relative pl-2">
          {/* 主轴线 */}
          <div className="absolute left-[26px] top-2 bottom-2 w-px bg-gradient-to-b from-celadon-300 via-celadon-200 to-transparent" />

          <div className="space-y-4">
            {day.items.map((item, idx) => {
              const style = itemTypeMap[item.type]
              return (
                <div key={idx} className="relative pl-12">
                  {/* 节点 */}
                  <div className={`absolute left-[18px] top-3 w-3.5 h-3.5 rounded-full ${style.dot} border-2 border-rice-50 shadow-sm z-10`} />
                  <div className={`card p-3.5 ${style.bg}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-serif text-sm text-ink-800 tabular-nums">{item.time}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${style.bg} ${style.text} font-serif`}>
                        {style.label}
                      </span>
                    </div>
                    <h3 className="font-serif text-[15px] text-ink-800 leading-snug">{item.title}</h3>
                    <p className="text-xs text-ink-700/60 mt-1 leading-relaxed">{item.desc}</p>
                    {item.tip && (
                      <p className="text-[11px] text-ochre-600/80 mt-2 flex items-start gap-1">
                        <span className="shrink-0">»</span>
                        <span>{item.tip}</span>
                      </p>
                    )}
                    {item.location && (
                      <p className="text-[11px] text-ink-700/40 mt-1.5 flex items-center gap-1">
                        <IconPin className="w-3 h-3" />
                        {item.location}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* 切换日 */}
        <div className="flex justify-between mt-6 gap-3">
          <button
            onClick={() => setActiveDay((d) => Math.max(1, d - 1))}
            disabled={activeDay === 1}
            className="flex-1 card-pressable py-2.5 text-sm font-serif text-ink-700/70 disabled:opacity-30"
          >
            上一日
          </button>
          <button
            onClick={() => setActiveDay((d) => Math.min(timeline.length, d + 1))}
            disabled={activeDay === timeline.length}
            className="flex-1 card-pressable py-2.5 text-sm font-serif text-ink-700/70 disabled:opacity-30"
          >
            下一日
          </button>
        </div>
      </div>
    </div>
  )
}
