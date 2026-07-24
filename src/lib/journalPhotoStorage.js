const STORE_NAME = 'photos'

function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result ?? null)
    request.onerror = () => reject(request.error)
  })
}

function transactionDone(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve()
    transaction.onerror = () => reject(transaction.error)
    transaction.onabort = () => reject(transaction.error || new Error('IndexedDB transaction aborted'))
  })
}

export function createJournalPhotoStore(database = globalThis.indexedDB, dbName = 'kaifeng-journal-photos') {
  let connection

  const open = () => {
    if (!database) return Promise.reject(new Error('IndexedDB is unavailable'))
    if (connection) return connection

    connection = new Promise((resolve, reject) => {
      const request = database.open(dbName, 1)
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE_NAME)) {
          request.result.createObjectStore(STORE_NAME)
        }
      }
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })

    return connection
  }

  return {
    async save(day, dataUrl) {
      const db = await open()
      const transaction = db.transaction(STORE_NAME, 'readwrite')
      const committed = transactionDone(transaction)
      transaction.objectStore(STORE_NAME).put(dataUrl, day)
      await committed
    },
    async get(day) {
      const db = await open()
      const transaction = db.transaction(STORE_NAME, 'readonly')
      return requestResult(transaction.objectStore(STORE_NAME).get(day))
    },
    async remove(day) {
      const db = await open()
      const transaction = db.transaction(STORE_NAME, 'readwrite')
      const committed = transactionDone(transaction)
      transaction.objectStore(STORE_NAME).delete(day)
      await committed
    },
  }
}

export function extractLegacyPhotos(source) {
  const records = {}
  const photos = []

  Object.entries(source || {}).forEach(([day, record]) => {
    if (!record || typeof record !== 'object') return
    const { photo, ...rest } = record
    records[day] = rest
    if (photo) photos.push({ day: Number(day), dataUrl: photo })
  })

  return { records, photos }
}

export const journalPhotoStore = createJournalPhotoStore()
