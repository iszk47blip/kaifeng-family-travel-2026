import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Timeline from './pages/Timeline'
import Wansuishan from './pages/Wansuishan'
import Qingming from './pages/Qingming'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/wansuishan" element={<Wansuishan />} />
        <Route path="/qingming" element={<Qingming />} />
      </Route>
    </Routes>
  )
}
