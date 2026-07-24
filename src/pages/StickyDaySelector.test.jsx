/* @vitest-environment jsdom */
import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Journal from './Journal'
import Timeline from './Timeline'

const SAFE_OFFSET = 'top-[calc(57px+env(safe-area-inset-top))]'

function hasSafeDaySelector(container) {
  return Array.from(container.querySelectorAll('.sticky')).some((element) =>
    element.className.includes(SAFE_OFFSET),
  )
}

describe('sticky day selectors', () => {
  it.each([
    ['Timeline', <Timeline />],
    ['Journal', <Journal />],
  ])('positions %s below the safe-area-aware page header', (_name, page) => {
    const { container } = render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        {page}
      </MemoryRouter>,
    )
    expect(hasSafeDaySelector(container)).toBe(true)
  })
})
