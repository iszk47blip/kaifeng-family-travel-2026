import { Outlet, useLocation } from 'react-router-dom'
import BottomNav from './BottomNav'

export default function Layout() {
  const location = useLocation()
  return (
    <div className="min-h-screen w-full flex justify-center">
      {/* 手机优先容器，桌面端居中限宽 */}
      <div className="w-full max-w-md min-h-screen flex flex-col relative bg-rice-100/60">
        <main className="flex-1 pb-24">
          <Outlet key={location.pathname} />
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
