import { describe, expect, it } from 'vitest'
import { getTripStatus } from './tripStatus.js'

const START = '2026-07-28'
const END = '2026-08-02'

describe('getTripStatus', () => {
  it('shows the number of days before departure', () => {
    expect(getTripStatus(START, END, new Date('2026-07-24T12:00:00'))).toEqual({
      label: '距启程',
      value: 4,
      unit: '天',
    })
  })

  it('shows the current trip day while the trip is in progress', () => {
    expect(getTripStatus(START, END, new Date('2026-07-30T12:00:00'))).toEqual({
      label: '旅程进行中',
      value: '第3天',
      unit: '',
    })
  })

  it('shows a completed state after the trip instead of a negative countdown', () => {
    expect(getTripStatus(START, END, new Date('2026-08-03T12:00:00'))).toEqual({
      label: '旅程',
      value: '已结束',
      unit: '',
    })
  })
})
