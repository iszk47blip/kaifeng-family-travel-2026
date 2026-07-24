import { useState, useEffect, useRef } from 'react'
import { timeline } from '../data/timeline'
import PageHeader from '../components/PageHeader'
import { IconStar } from '../components/icons'
import { extractLegacyPhotos, journalPhotoStore } from '../lib/journalPhotoStorage'

const STORAGE_KEY = 'kaifeng-journal'

export default function Journal() {
  const [activeDay, setActiveDay] = useState(1)
  const [records, setRecords] = useState({})
  const [photos, setPhotos] = useState({})
  const [photoError, setPhotoError] = useState('')
  const fileRef = useRef(null)
  const recordsRef = useRef({})
  const legacyPhotos = useRef(new Map())
  const loadedPhotoDays = useRef(new Set())

  const persistRecords = (next) => {
    const payload = { ...next }
    legacyPhotos.current.forEach((dataUrl, day) => {
      payload[day] = { ...(payload[day] || {}), photo: dataUrl }
    })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (!saved) return

      const migrated = extractLegacyPhotos(JSON.parse(saved))
      recordsRef.current = migrated.records
      setRecords(migrated.records)

      if (migrated.photos.length > 0) {
        const photoMap = {}
        migrated.photos.forEach(({ day, dataUrl }) => {
          legacyPhotos.current.set(day, dataUrl)
          loadedPhotoDays.current.add(day)
          photoMap[day] = dataUrl
        })
        setPhotos(photoMap)

        Promise.all(migrated.photos.map(({ day, dataUrl }) => journalPhotoStore.save(day, dataUrl)))
          .then(() => {
            legacyPhotos.current.clear()
            persistRecords(recordsRef.current)
          })
          .catch(() => setPhotoError('照片迁移失败，请重新选择照片'))
      }
    } catch (e) { /* ignore */ }
  }, [])

  useEffect(() => {
    if (loadedPhotoDays.current.has(activeDay)) return
    loadedPhotoDays.current.add(activeDay)

    journalPhotoStore.get(activeDay)
      .then((dataUrl) => setPhotos((prev) => ({ ...prev, [activeDay]: dataUrl })))
      .catch(() => {
        loadedPhotoDays.current.delete(activeDay)
        setPhotoError('照片读取失败，请稍后重试')
      })
  }, [activeDay])

  const update = (field, value) => {
    setRecords((prev) => {
      const next = { ...prev, [activeDay]: { ...(prev[activeDay] || {}), [field]: value } }
      recordsRef.current = next
      try { persistRecords(next) } catch (e) { /* ignore */ }
      return next
    })
  }

  const day = timeline.find((d) => d.day === activeDay)
  const rec = records[activeDay] || {}
  const currentPhoto = photos[activeDay]

  const openPhotoPicker = () => {
    if (!fileRef.current) return
    fileRef.current.value = ''
    fileRef.current.click()
  }

  const onPhoto = (e) => {
    const input = e.target
    const file = input.files?.[0]
    if (!file) return

    const selectedDay = activeDay
    const reader = new FileReader()
    reader.onload = async () => {
      try {
        await journalPhotoStore.save(selectedDay, reader.result)
        loadedPhotoDays.current.add(selectedDay)
        setPhotos((prev) => ({ ...prev, [selectedDay]: reader.result }))
        setPhotoError('')
      } catch (error) {
        setPhotoError('照片保存失败，请检查浏览器存储空间')
      } finally {
        input.value = ''
      }
    }
    reader.onerror = () => {
      input.value = ''
      setPhotoError('照片读取失败，请重新选择')
    }
    reader.readAsDataURL(file)
  }

  const removePhoto = async () => {
    try {
      await journalPhotoStore.remove(activeDay)
      setPhotos((prev) => ({ ...prev, [activeDay]: null }))
      if (fileRef.current) fileRef.current.value = ''
      setPhotoError('')
    } catch (error) {
      setPhotoError('照片删除失败，请稍后重试')
    }
  }

  return (
    <div>
      <PageHeader title="旅行记录" subtitle="每日美好瞬间" accent="celadon" back />

      {/* 日期选择 */}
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

      <div className="px-4 pt-5 pb-6 space-y-5">
        {/* 当日概要 */}
        <div className="card p-4 bg-gradient-to-br from-celadon-600/8 to-transparent">
          <p className="text-xs text-ochre-500 font-serif">Day {day.day} · {day.date} {day.weekday}</p>
          <h2 className="font-serif text-lg text-ink-800 mt-1">{day.title}</h2>
          <p className="text-xs text-ink-700/60 mt-1 font-serif">{day.subtitle}</p>
        </div>

        {/* 评分 */}
        <section className="card p-4">
          <p className="font-serif text-sm text-ink-800 mb-3">今日评分</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} onClick={() => update('rating', n)} className="active:scale-90 transition-transform">
                <IconStar
                  className="w-8 h-8"
                  filled={n <= (rec.rating || 0)}
                  style={n <= (rec.rating || 0) ? { color: '#C2724F' } : { color: '#E3DAC8' }}
                />
              </button>
            ))}
          </div>
        </section>

        {/* 文字记录 */}
        <section className="card p-4 space-y-3">
          <div>
            <label className="text-xs text-tea-600 font-serif">今天最好玩的</label>
            <input
              value={rec.best || ''}
              onChange={(e) => update('best', e.target.value)}
              placeholder="记录今天的亮点…"
              className="w-full mt-1.5 px-3 py-2.5 rounded-xl bg-rice-200/40 border border-rice-200/80 text-sm text-ink-800 placeholder:text-ink-700/30 outline-none focus:border-celadon-400"
            />
          </div>
          <div>
            <label className="text-xs text-tea-600 font-serif">女儿最喜欢</label>
            <input
              value={rec.daughter || ''}
              onChange={(e) => update('daughter', e.target.value)}
              placeholder="宝贝的快乐时刻…"
              className="w-full mt-1.5 px-3 py-2.5 rounded-xl bg-rice-200/40 border border-rice-200/80 text-sm text-ink-800 placeholder:text-ink-700/30 outline-none focus:border-celadon-400"
            />
          </div>
        </section>

        {/* 照片 */}
        <section className="card p-4">
          <p className="font-serif text-sm text-ink-800 mb-3">今日照片</p>
          {currentPhoto ? (
            <div className="relative">
              <img src={currentPhoto} alt="今日照片" className="w-full rounded-xl object-cover max-h-72" />
              <button
                onClick={removePhoto}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-ink-900/50 text-rice-50 text-xs flex items-center justify-center"
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              onClick={openPhotoPicker}
              className="w-full py-8 rounded-xl border-2 border-dashed border-rice-300 text-ink-700/40 text-xs font-serif"
            >
              + 点击上传照片
            </button>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={onPhoto}
            className="hidden"
          />
          {photoError && <p className="text-[11px] text-ochre-600 mt-2">{photoError}</p>}
        </section>
      </div>
    </div>
  )
}
