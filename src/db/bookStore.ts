import { dbPromise } from './indexedDB';
import type { Book, OfflineBook } from '../types/book';

export const saveOfflineBook = async (book: Book) => {
  const db = await dbPromise;

  return db.add('books', {
    ...book,
    synced: false,
  } as OfflineBook);
};

export const getUnsyncedBooks = async (): Promise<OfflineBook[]> => {
  const db = await dbPromise;
  const all = await db.getAll('books');
  return all.filter((b) => !b.synced);
};

export const markSynced = async (local_id: number) => {
  const db = await dbPromise;
  const book = await db.get('books', local_id);

  if (!book) return;

  book.synced = true;
  return db.put('books', book);
};


export const saveAllBooksOffline = async (books: Book[]) => {
  const db = await dbPromise;

  const tx = db.transaction('books', 'readwrite');
  const store = tx.objectStore('books');

  for (const book of books) {
    await store.put({
      ...book,
      synced: true,
    });
  }

  await tx.done;
};

export const getAllOfflineBooks = async () => {
  const db = await dbPromise;
  return await db.getAll('books');
};