/* @vitest-environment jsdom */
import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Journal from './Journal'
import { journalPhotoStore } from '../lib/journalPhotoStorage'

function renderJournal() {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Journal />
    </MemoryRouter>,
  )
}

describe('Journal persistence', () => {
  beforeEach(async () => {
    cleanup()
    vi.restoreAllMocks()
    localStorage.clear()
    await journalPhotoStore.remove(1).catch(() => {})
  })

  it('keeps photos out of localStorage and allows the same file to be selected again', async () => {
    const user = userEvent.setup()
    const { container } = renderJournal()
    const input = container.querySelector('input[type="file"]')
    const photo = new File(['photo-bytes'], 'day-one.png', { type: 'image/png' })

    await user.upload(input, photo)
    await screen.findByAltText('今日照片')

    const saved = JSON.parse(localStorage.getItem('kaifeng-journal'))
    expect(saved?.['1']?.photo).toBeUndefined()

    await user.click(screen.getByRole('button', { name: '✕' }))
    await waitFor(() => expect(screen.queryByAltText('今日照片')).toBeNull())

    await user.upload(input, photo)
    await screen.findByAltText('今日照片')
  })

  it('keeps a legacy inline photo until its IndexedDB migration commits', async () => {
    let finishMigration
    const migration = new Promise((resolve) => { finishMigration = resolve })
    vi.spyOn(journalPhotoStore, 'save').mockReturnValue(migration)
    localStorage.setItem('kaifeng-journal', JSON.stringify({
      1: { best: '夜游', photo: 'data:image/png;base64,legacy' },
    }))

    renderJournal()
    await waitFor(() => expect(journalPhotoStore.save).toHaveBeenCalled())
    expect(JSON.parse(localStorage.getItem('kaifeng-journal'))['1'].photo).toBe('data:image/png;base64,legacy')

    finishMigration()
    await waitFor(() => {
      expect(JSON.parse(localStorage.getItem('kaifeng-journal'))['1'].photo).toBeUndefined()
    })
  })

  it('preserves rapid edits made in the same React batch', () => {
    renderJournal()

    act(() => {
      fireEvent.change(screen.getByPlaceholderText('记录今天的亮点…'), { target: { value: '夜游' } })
      fireEvent.change(screen.getByPlaceholderText('宝贝的快乐时刻…'), { target: { value: '花船' } })
    })

    expect(JSON.parse(localStorage.getItem('kaifeng-journal'))['1']).toEqual({
      best: '夜游',
      daughter: '花船',
    })
  })
})
