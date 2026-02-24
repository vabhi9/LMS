import { useEffect, useMemo, useState } from "react";
import { syncBooks } from "../sync/syncService";
import BookForm from "./BookFrom";
import type { Book } from "../types/book";
import {
  fetchBooks,
  createBookOnline,
  deleteBookOnline,
  updateBookOnline,
} from "../api/bookApi";
import { saveOfflineBook, saveAllBooksOffline, getAllOfflineBooks } from "../db/bookStore";

export default function BookManagement() {
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const emptyForm: Book = {
    id: 0,
    isbn: "",
    title: "",
    category: "",
    author: "",
    publication: "",
  };

  const [form, setForm] = useState<Book>(emptyForm);

  // ================= FETCH =================
const loadBooks = async () => {
  const offlineBooks = await getAllOfflineBooks();

  if (offlineBooks.length) {
    setBooks(offlineBooks);
  }

  if (navigator.onLine) {
    try {
      const data = await fetchBooks();
      setBooks(data);
      await saveAllBooksOffline(data);
    } catch (error) {
      console.log("Using offline cache");
    }
  }
};

  useEffect(() => {
    loadBooks();
  }, []);

  // ================= SAVE / UPDATE =================
  const handleSubmit = async () => {
    if (navigator.onLine) {
      if (editingId) {
        await updateBookOnline(editingId, form);
      } else {
        await createBookOnline(form);
      }
      loadBooks();
    } else {
      setBooks((prev) => [...prev, { ...form, id: Date.now() }]);
      await saveOfflineBook(form);
      alert("Saved Offline");
    }

    resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  // ================= EDIT =================
  const handleEdit = (book: Book) => {
    setEditingId(book.id!);
    setForm(book);
  };

  // ================= DELETE =================
  const handleDelete = async (id: number) => {
    if (navigator.onLine) {
      await deleteBookOnline(id);
      loadBooks();
    } else {
      setBooks((prev) => prev.filter((b) => b.id !== id));
    }
  };

  // const handleOnline = async () => {
  //   console.log("Internet Back — Syncing...");
  //   const offlineBooks = await getUnsyncedBooks(); // correct DB

  //   if (!offlineBooks.length) return;

  //   try {
  //     await bulkSyncBooks(offlineBooks); // send all at once
  //     for (const b of offlineBooks) {
  //       if (b.local_id) await markSynced(b.local_id); // mark synced
  //     }
  //     loadBooks(); // reload online books
  //     console.log("✅ Offline books synced");
  //   } catch (err) {
  //     console.log("❌ Sync failed", err);
  //   }
  // };

  // ================= 🔥 SIMPLE GLOBAL FILTER =================
  const filteredBooks = useMemo(() => {
    const value = search.toLowerCase();

    return books.filter((b) =>
      `${b.isbn} ${b.title} ${b.author} ${b.category} ${b.publication}`
        .toLowerCase()
        .includes(value),
    );
  }, [books, search]);

  useEffect(() => {
    const handleOnline = async () => {
      console.log("Internet Back — Syncing...");
      await syncBooks();
      await loadBooks();
    };

    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  // ================= UI =================
  return (
    <>
      {isFormOpen && (
        <BookForm
          form={form}
          setForm={setForm}
          editingId={editingId}
          handleSubmit={handleSubmit}
          setIsFormOpen={setIsFormOpen}
        />
      )}
      <div className="min-h-screen bg-zinc-500 p-10">
        <div className="max-w-7xl mx-auto bg-zinc-200 p-10 rounded-3xl shadow-2xl space-y-8">
          {/* Header */}
          <h2 className="text-3xl font-bold text-zinc-800">
            📚 Book Management
          </h2>

          <div className="flex justify-between">
            {/* Search */}
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍 Search anything (title, author, isbn...)"
              className="
          w-96 px-5 py-3 rounded-xl
          shadow-md
          bg-white
          focus:outline-none
          hover:shadow-lg
          focus:scale-105
          transition
        "
            />

            <button
              className="bg-blue-500 cursor-pointer hover:bg-blue-600 rounded-2xl px-6 text-white"
              onClick={() => setIsFormOpen(true)}
            >
              Add New Book
            </button>
          </div>

          {/* ================= FORM ================= */}
          {/* <div className="grid grid-cols-3 gap-5">
            {["isbn", "title", "category", "author", "publication"].map(
              (key) => (
                <input
                  key={key}
                  placeholder={key}
                  value={(form as any)[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="
              px-4 py-3 rounded-xl
              shadow-md
              bg-white
              focus:outline-none
              hover:shadow-lg
              focus:scale-105
              transition
            "
                />
              ),
            )}

            <button
              onClick={handleSubmit}
              className="
            col-span-3 
            bg-blue-500 text-white
            py-3 rounded-xl font-semibold
            hover:bg-blue-700
            hover:scale-[1.02]
            shadow-md
            transition
          "
            >
              {editingId ? "Update Book" : "Add Book"}
            </button>
          </div> */}

          {/* ================= TABLE ================= */}
          <div className="overflow-x-auto rounded-2xl shadow-lg">
            <table className="w-full table-fixed text-sm">
              <thead className="bg-zinc-100 text-zinc-700">
                <tr className="h-14 border-b font-semibold">
                  <th className="w-[18%] px-4 text-left">ISBN</th>
                  <th className="w-[26%] px-4 text-left">Title</th>
                  <th className="w-[18%] px-4 text-left">Author</th>
                  <th className="w-[14%] px-4 text-left">Category</th>
                  <th className="w-[14%] px-4 text-left">Publication</th>
                  <th className="w-[10%] text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredBooks.map((b) => (
                  <tr
                    key={b.id}
                    className="
                  h-16 border-b
                  hover:bg-blue-50
                  transition
                "
                  >
                    <td className="px-4 truncate whitespace-nowrap">
                      {b.isbn}
                    </td>
                    <td className="px-4 truncate whitespace-nowrap">
                      {b.title}
                    </td>
                    <td className="px-4 truncate whitespace-nowrap">
                      {b.author}
                    </td>
                    <td className="px-4 truncate whitespace-nowrap">
                      {b.category}
                    </td>
                    <td className="px-4 truncate whitespace-nowrap">
                      {b.publication}
                    </td>

                    <td>
                      <div className="flex justify-center items-center gap-3">
                        <button
                          onClick={() => handleEdit(b)}
                          className="
                        w-10 h-10 flex items-center justify-center
                        rounded-xl bg-blue-100
                        hover:bg-blue-500 hover:text-white
                        hover:scale-110 transition
                      "
                        >
                          ✏️
                        </button>

                        <button
                          onClick={() => handleDelete(b.id!)}
                          className="
                        w-10 h-10 flex items-center justify-center
                        rounded-xl bg-red-100
                        hover:bg-red-500 hover:text-white
                        hover:scale-110 transition
                      "
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-gray-500">
            Showing {filteredBooks.length} of {books.length} books
          </p>
        </div>
      </div>
    </>
  );
}
