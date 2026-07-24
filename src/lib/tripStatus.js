const DAY_MS = 24 * 60 * 60 * 1000

function toLocalDate(value) {
  const date = value instanceof Date ? value : new Date(`${value}T00:00:00`)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function getTripStatus(startDate, endDate, now = new Date()) {
  const today = toLocalDate(now)
  const start = toLocalDate(startDate)
  const end = toLocalDate(endDate)

  if (today < start) {
    return {
      label: '距启程',
      value: Math.ceil((start - today) / DAY_MS),
      unit: '天',
    }
  }

  if (today <= end) {
    return {
      label: '旅程进行中',
      value: `第${Math.floor((today - start) / DAY_MS) + 1}天`,
      unit: '',
    }
  }

  return {
    label: '旅程',
    value: '已结束',
    unit: '',
  }
}
