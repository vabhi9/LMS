import { openDB } from 'idb';

export const dbPromise = openDB('library-db', 1, {
  // upgrade(db) {
  //   if (!db.objectStoreNames.contains('books')) {
  //     db.createObjectStore('books', {
  //       keyPath: 'local_id',
  //       autoIncrement: true,
  //     });
  //   }
  // },

  upgrade(db) {
  if (!db.objectStoreNames.contains('books_cache')) {
    db.createObjectStore('books_cache', {
      keyPath: 'id',
    });
  }

  if (!db.objectStoreNames.contains('books_unsynced')) {
    db.createObjectStore('books_unsynced', {
      keyPath: 'local_id',
      autoIncrement: true,
    });
  }
}
});