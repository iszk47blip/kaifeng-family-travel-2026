import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { createJournalPhotoStore, extractLegacyPhotos } from './journalPhotoStorage.js'

describe('journal photo storage', () => {
  it('stores photos outside localStorage records and removes them independently', async () => {
    const store = createJournalPhotoStore(indexedDB, 'journal-photo-test')

    await store.save(1, 'data:image/png;base64,photo')
    expect(await store.get(1)).toBe('data:image/png;base64,photo')

    await store.remove(1)
    expect(await store.get(1)).toBeNull()
  })

  it('waits for the IndexedDB transaction to commit before resolving a save', async () => {
    let transaction
    const database = {
      open() {
        const request = {}
        queueMicrotask(() => {
          request.result = {
            objectStoreNames: { contains: () => true },
            transaction() {
              const putRequest = {}
              transaction = {
                objectStore: () => ({ put: () => putRequest }),
              }
              queueMicrotask(() => putRequest.onsuccess?.())
              return transaction
            },
          }
          request.onsuccess?.()
        })
        return request
      },
    }
    const store = createJournalPhotoStore(database, 'controlled-transaction')
    let settled = false
    const saving = store.save(1, 'data:image/png;base64,photo').then(() => { settled = true })

    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(settled).toBe(false)

    transaction.oncomplete()
    await saving
    expect(settled).toBe(true)
  })

  it('extracts legacy inline photos without mutating journal text', () => {
    const original = {
      1: { best: '夜游', daughter: '花船', rating: 5, photo: 'data:image/jpeg;base64,legacy' },
      2: { best: '武侠城' },
    }

    expect(extractLegacyPhotos(original)).toEqual({
      records: {
        1: { best: '夜游', daughter: '花船', rating: 5 },
        2: { best: '武侠城' },
      },
      photos: [{ day: 1, dataUrl: 'data:image/jpeg;base64,legacy' }],
    })
    expect(original[1].photo).toBe('data:image/jpeg;base64,legacy')
  })
})
