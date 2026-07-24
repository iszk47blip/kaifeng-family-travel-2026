import { food } from '../data/food'
import PageHeader, { SectionTitle } from '../components/PageHeader'

export default function Food() {
  return (
    <div>
      <PageHeader title={food.title} subtitle={food.subtitle} accent="ochre" back />

      <div className="px-4 pt-5 pb-6 space-y-6">
        {food.scenarios.map((s) => (
          <section key={s.title}>
            <SectionTitle sub={s.desc}>{s.title}</SectionTitle>
            <div className="space-y-2.5">
              {s.items.map((item) => (
                <div key={item.name} className="card p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="text-2xl shrink-0">{s.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm text-ink-800">{item.name}</p>
                      <p className="text-[11px] text-ink-700/55 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <span className="seal-ochre shrink-0 ml-2">推荐</span>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="card p-4 bg-gradient-to-br from-ochre-500/8 to-transparent border-ochre-500/15">
          <p className="font-serif text-sm text-ink-800 mb-1.5">选择原则</p>
          <p className="text-xs text-ink-700/60 leading-relaxed">
            家庭正餐优先环境舒服、有空调的餐厅；夜市只体验一次，不重复。孩子体验优先，不追求打卡数量。
          </p>
        </div>
      </div>
    </div>
  )
}
