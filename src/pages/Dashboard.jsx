import { useNavigate } from 'react-router-dom'
import { tripInfo, quickLinks, goldenRules } from '../data/tripInfo'
import { timeline } from '../data/timeline'
import { quickLinkIcons, IconChevronRight, IconPin, IconSparkle, IconClock } from '../components/icons'
import { getTripStatus } from '../lib/tripStatus'

export default function Dashboard() {
  const navigate = useNavigate()
  const tripStatus = getTripStatus(tripInfo.startDate, tripInfo.endDate)
  const todayPlan = timeline[0]

  const colorMap = {
    celadon: 'text-celadon-600 bg-celadon-500/8',
    tea: 'text-tea-600 bg-tea-500/8',
    ochre: 'text-ochre-500 bg-ochre-500/8',
  }

  return (
    <div className="min-h-screen">
      {/* 顶部封面区 */}
      <section className="relative overflow-hidden pt-12 pb-8 px-5 bg-gradient-to-b from-celadon-600/20 via-celadon-400/8 to-transparent">
        <svg className="absolute top-0 right-0 w-40 h-40 text-celadon-400/15 -mr-6 -mt-4" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 80 L25 40 L40 60 L55 25 L75 55 L95 35 L95 95 L5 95 Z" />
          <path d="M5 80 L25 40 L40 60" />
        </svg>
        <svg className="absolute bottom-0 left-0 w-32 h-32 text-ochre-500/10 -ml-4" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="20" />
        </svg>

        <div className="relative">
          <p className="text-xs tracking-[0.3em] text-celadon-600/70 font-serif">{tripInfo.destination}</p>
          <h1 className="font-serif text-3xl text-ink-800 mt-1 leading-tight">
            {tripInfo.title}
          </h1>
          <p className="font-serif text-sm text-ink-700/60 mt-2 italic">「{tripInfo.motto}」</p>

          {/* 倒计时 */}
          <div className="mt-5 inline-flex items-baseline gap-2 bg-rice-50/70 backdrop-blur-sm rounded-full px-4 py-2 border border-celadon-400/20">
            <span className="text-xs text-ink-700/60 font-serif">{tripStatus.label}</span>
            <span className="font-serif text-2xl text-ochre-500 font-bold tabular-nums">{tripStatus.value}</span>
            {tripStatus.unit && <span className="text-xs text-ink-700/60 font-serif">{tripStatus.unit}</span>}
          </div>

          {/* 行程概要 */}
          <div className="mt-5 flex items-center gap-4 text-xs text-ink-700/70 font-serif">
            <span className="flex items-center gap-1">
              <IconClock className="w-3.5 h-3.5 text-celadon-500" />
              {tripInfo.startDate.slice(5)} - {tripInfo.endDate.slice(5)}
            </span>
            <span className="text-rice-300">·</span>
            <span>{tripInfo.days}天{tripInfo.nights}晚</span>
          </div>
        </div>
      </section>

      <div className="px-4 space-y-6">
        {/* 旅行黄金原则 - 提醒区 */}
        <section className="card p-4 bg-gradient-to-br from-ochre-500/8 to-transparent border-ochre-500/15">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-ochre-500/10 flex items-center justify-center text-ochre-500 shrink-0">
              <IconSparkle className="w-4 h-4" />
            </div>
            <h2 className="section-title">旅行黄金原则</h2>
          </div>
          <div className="space-y-2">
            {goldenRules.map((rule, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span className="font-serif text-xs text-ochre-500 mt-0.5 tabular-nums shrink-0">{i + 1}.</span>
                <p className="text-xs text-ink-700/75 leading-relaxed">{rule}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 旅行核心策略 */}
        <section className="card p-4">
          <h2 className="section-title mb-3">核心策略</h2>
          <div className="grid grid-cols-3 gap-2">
            {tripInfo.strategy.map((s) => (
              <div key={s.time} className="text-center py-2">
                <p className="text-[11px] text-ink-700/50 font-serif">{s.time}</p>
                <p className="font-serif text-sm text-celadon-600 mt-1">{s.action}</p>
                <p className="text-[10px] text-ink-700/45 mt-0.5">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 家庭成员 */}
        <section className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">出行成员</h2>
            <span className="text-xs text-ink-700/40 font-serif">一家三口</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {tripInfo.members.map((m) => (
              <div key={m.role} className="flex flex-col items-center gap-1.5 py-2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-celadon-200/60 to-rice-200 flex items-center justify-center text-2xl border border-rice-200">
                  {m.emoji}
                </div>
                <span className="font-serif text-sm text-ink-800">{m.role}</span>
                <span className="text-[10px] text-ink-700/50">{m.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 快捷入口 */}
        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="section-title">行程导航</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {quickLinks.map((link) => {
              const Icon = quickLinkIcons[link.icon]
              return (
                <button
                  key={link.id}
                  onClick={() => navigate(`/${link.id}`)}
                  className="card-pressable p-4 text-left flex flex-col gap-2"
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colorMap[link.color] || colorMap.celadon}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-serif text-sm text-ink-800">{link.title}</p>
                    <p className="text-[11px] text-ink-700/50 mt-0.5">{link.desc}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        {/* 首日预览 */}
        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="section-title">首日安排</h2>
            <button onClick={() => navigate('/timeline')} className="text-xs text-celadon-600 flex items-center font-serif">
              全部行程 <IconChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <button onClick={() => navigate('/timeline')} className="card-pressable p-4 w-full text-left">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-ochre-500 font-serif">Day {todayPlan.day} · {todayPlan.date} {todayPlan.weekday}</p>
                <p className="font-serif text-base text-ink-800 mt-0.5">{todayPlan.title}</p>
              </div>
              <span className="seal-celadon">{todayPlan.weather.temp}</span>
            </div>
            <div className="space-y-2.5">
              {todayPlan.items.slice(0, 3).map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-xs font-serif text-celadon-600 tabular-nums w-12 mt-0.5">{item.time}</span>
                  <span className="text-sm text-ink-700/80 flex-1">{item.title}</span>
                </div>
              ))}
              <p className="text-[11px] text-ink-700/40 pt-1">共 {todayPlan.items.length} 项安排</p>
            </div>
          </button>
        </section>

        {/* 住宿与贴士 */}
        <section className="grid grid-cols-1 gap-3">
          <div className="card p-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-tea-500/10 flex items-center justify-center text-tea-600 shrink-0">
                <IconPin className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-serif text-sm text-ink-800">{tripInfo.hotel.name}</p>
                <p className="text-[11px] text-ink-700/50 mt-0.5">{tripInfo.hotel.location}</p>
                <p className="text-[11px] text-ink-700/50">{tripInfo.hotel.checkIn} → {tripInfo.hotel.checkOut} · {tripInfo.hotel.nights}晚</p>
              </div>
            </div>
          </div>

          <div className="card p-4 bg-gradient-to-br from-ochre-500/8 to-transparent border-ochre-500/15">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-ochre-500/10 flex items-center justify-center text-ochre-500 shrink-0">
                <IconSparkle className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-serif text-sm text-ink-800">出行提醒</p>
                <p className="text-xs text-ink-700/60 mt-1 leading-relaxed">{tripInfo.weatherTips}</p>
              </div>
            </div>
          </div>
        </section>

        <p className="text-center text-[10px] text-ink-700/30 font-serif pt-2 pb-4">
          汴京旧梦 · 2026夏
        </p>
      </div>
    </div>
  )
}
