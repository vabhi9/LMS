import { getUnsyncedBooks, markSynced } from '../db/bookStore';
import { bulkSyncBooks } from '../api/bookApi';

let isSyncing = false;

export const syncBooks = async () => {
  if (isSyncing) return;

  try {
    isSyncing = true;

    const offlineBooks = await getUnsyncedBooks();
    if (!offlineBooks.length) return;

    const booksToSync = offlineBooks.map(({ local_id, synced, ...rest }) => rest);

    await bulkSyncBooks(booksToSync);

    for (const book of offlineBooks) {
      if (book.local_id) {
        await markSynced(book.local_id);
      }
    }

    console.log("✅ Sync completed");

  } catch (error) {
    console.error("❌ Sync failed", error);
  } finally {
    isSyncing = false;
  }
};