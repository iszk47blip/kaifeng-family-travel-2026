import { NavLink, useNavigate } from 'react-router-dom'
import { IconHome, IconScroll, IconMountain, IconLantern } from './icons'

const navItems = [
  { to: '/', label: '首页', Icon: IconHome, end: true },
  { to: '/timeline', label: '行程', Icon: IconScroll, end: false },
  { to: '/wansuishan', label: '万岁山', Icon: IconMountain, end: false },
  { to: '/qingming', label: '夜游', Icon: IconLantern, end: false },
]

export default function BottomNav() {
  const navigate = useNavigate()
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 safe-bottom">
      <div className="mx-3 mb-3 rounded-2xl bg-rice-50/90 backdrop-blur-lg border border-rice-300/60 shadow-cardHover">
        <div className="grid grid-cols-4">
          {navItems.map(({ to, label, Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={(e) => { e.preventDefault(); navigate(to) }}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2.5 transition-colors ${
                  isActive ? 'text-ochre-500' : 'text-ink-700/50'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
                  <span className="text-[10px] font-serif tracking-wide">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
