// 旅行总览数据
export const tripInfo = {
  title: '2026开封亲子旅行',
  subtitle: '梦回大宋 · 汴京旧梦',
  destination: '河南 · 开封',
  startDate: '2026-07-28',
  endDate: '2026-08-02',
  days: 6,
  nights: 5,
  members: [
    { role: '爸爸', emoji: '👨', desc: '摄影担当' },
    { role: '妈妈', emoji: '👩', desc: '行程总管' },
    { role: '女儿', emoji: '👧', desc: '9岁 · 开心果' },
  ],
  // 旅行格言
  motto: '一朝步入画卷，一日梦回千年',
  // 关键天气提示（7月底开封盛夏）
  weatherTips: '盛暑高温，日均32-36℃，午后多雷阵雨，注意防暑补水',
  // 预算
  budget: {
    total: 8500,
    spent: 0,
    currency: 'CNY',
  },
  // 住宿
  hotel: {
    name: '清明上河园旁精品民宿',
    location: '龙亭区 · 西门内',
    checkIn: '07-28',
    checkOut: '08-02',
    nights: 5,
  },
}

// 快捷入口
export const quickLinks = [
  { id: 'timeline', title: '每日行程', desc: '6天5晚详细安排', icon: 'scroll', color: 'celadon' },
  { id: 'wansuishan', title: '万岁山攻略', desc: '武侠城亲子玩法', icon: 'mountain', color: 'tea' },
  { id: 'qingming', title: '清明上河园夜游', desc: '大宋夜宴全攻略', icon: 'lantern', color: 'ochre' },
  { id: 'checklist', title: '出行清单', desc: '防暑装备与证件', icon: 'list', color: 'celadon' },
]

// 行前清单
export const checklist = {
  证件: ['身份证（成人）', '户口本/出生证（女儿）', '学生证'],
  防暑: ['防晒霜 SPF50+', '遮阳帽 ×3', '便携小风扇', '冰丝袖套', '墨镜'],
  药品: ['藿香正气水', '创可贴', '驱蚊液', '肠胃药', '儿童退烧药'],
  日用: ['大容量水壶', '充电宝', '湿巾', '雨伞/雨衣', '亲子小背包'],
  穿搭: ['速干衣裤', '舒适运动鞋', '汉服一套（拍照）', '泳衣（酒店泳池）'],
}
