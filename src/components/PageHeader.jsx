import { useNavigate } from 'react-router-dom'
import { IconChevronLeft } from './icons'

// 页面头部 - 宋式标题栏
export default function PageHeader({ title, subtitle, accent = 'celadon', back = true, right = null }) {
  const navigate = useNavigate()
  const accentMap = {
    celadon: 'from-celadon-600/15 to-celadon-400/5 text-celadon-700',
    ochre: 'from-ochre-500/15 to-ochre-400/5 text-ochre-600',
    tea: 'from-tea-500/15 to-tea-400/5 text-tea-600',
  }
  return (
    <header className={`sticky top-0 z-40 bg-gradient-to-b ${accentMap[accent]} backdrop-blur-md border-b border-rice-200/60 safe-top`}>
      <div className="flex items-center px-4 py-3 gap-3">
        {back && (
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 -ml-1 flex items-center justify-center rounded-full text-ink-700/70 active:bg-rice-200/60"
            aria-label="返回"
          >
            <IconChevronLeft className="w-5 h-5" />
          </button>
        )}
        <div className="flex-1 min-w-0">
          <h1 className="font-serif text-lg leading-tight text-ink-800 truncate">{title}</h1>
          {subtitle && <p className="text-xs text-ink-700/60 mt-0.5 truncate">{subtitle}</p>}
        </div>
        {right}
      </div>
    </header>
  )
}

// 章节标题 - 带宋式分隔
export function SectionTitle({ children, sub }) {
  return (
    <div className="mb-4">
      <div className="song-divider">
        <span className="font-serif text-base text-ink-800">{children}</span>
      </div>
      {sub && <p className="text-xs text-ink-700/50 mt-1.5 text-center">{sub}</p>}
    </div>
  )
}
