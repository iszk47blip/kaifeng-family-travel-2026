// 旅行总览数据
export const tripInfo = {
  title: '2026暑假河南开封亲子旅行',
  subtitle: '梦回大宋 · 汴京旧梦',
  destination: '河南 · 开封',
  startDate: '2026-07-28',
  endDate: '2026-08-02',
  days: 6,
  nights: 5,
  members: [
    { role: '爸爸', emoji: '👨', desc: '摄影担当' },
    { role: '妈妈', emoji: '👩', desc: '行程总管' },
    { role: '女儿', emoji: '👧', desc: '9岁 · 1.3米' },
  ],
  child: {
    age: 9,
    height: '1.3米',
  },
  motto: '一朝步入画卷，一日梦回千年',
  weatherTips: '盛暑高温，日均32-36℃，午后多雷阵雨，注意防暑补水',
  hotel: {
    name: '全季酒店（开封万岁山东门河大夜市店）',
    location: '万岁山东门 · 河大夜市旁',
    checkIn: '07-28',
    checkOut: '08-02',
    nights: 5,
  },
  // 核心玩法
  corePlan: [
    { name: '万岁山三日票', desc: '不焦虑，可重复体验' },
    { name: '清明上河园夜游', desc: '宋代夜生活体验' },
    { name: '汴河花船', desc: '灯影桨声' },
  ],
  // 旅行核心策略
  strategy: [
    { time: '上午', action: '抢资源', desc: '玩核心项目' },
    { time: '下午', action: '酒店回血', desc: '12:00-16:30 休息' },
    { time: '晚上', action: '享受氛围', desc: '夜景与演出' },
  ],
}

// 旅行黄金原则 - 首页提醒区展示
export const goldenRules = [
  '不要追求一天玩完',
  '上午玩核心项目',
  '12:00-16:30 尽量酒店休息',
  '热门项目排队超过45分钟放弃',
  '三日票最大的价值是不焦虑',
  '孩子体验优先',
]

// 快捷入口
export const quickLinks = [
  { id: 'timeline', title: '每日行程', desc: '6天5晚当天指引', icon: 'scroll', color: 'celadon' },
  { id: 'wansuishan', title: '万岁山攻略', desc: '现场决策工具', icon: 'mountain', color: 'tea' },
  { id: 'qingming', title: '清明上河园夜游', desc: '夜游路线指引', icon: 'lantern', color: 'ochre' },
  { id: 'food', title: '美食指南', desc: '按场景推荐', icon: 'bowl', color: 'ochre' },
  { id: 'checklist', title: '行李清单', desc: '出行装备核对', icon: 'list', color: 'celadon' },
  { id: 'pitfalls', title: '避坑指南', desc: '现场常见问题', icon: 'shield', color: 'tea' },
  { id: 'journal', title: '旅行记录', desc: '每日美好瞬间', icon: 'book', color: 'celadon' },
]

// 行前清单 - 出行当天核对
export const checklist = {
  证件: ['身份证（成人）', '户口本/出生证（女儿）'],
  防暑: ['防晒霜 SPF50+', '遮阳帽 ×3', '便携小风扇', '冰丝袖套', '墨镜'],
  日用: ['大容量水杯', '充电宝', '湿纸巾', '雨伞/雨衣', '亲子小背包'],
  防护: ['防蚊用品', '藿香正气水', '创可贴', '肠胃药', '儿童退烧药'],
  穿搭: ['速干衣裤', '舒适运动鞋', '汉服一套（拍照）'],
  零食: ['儿童备用零食', '平板/耳机（车上用）'],
}
