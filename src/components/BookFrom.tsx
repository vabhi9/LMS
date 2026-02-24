import type { ChangeEvent, FormEvent, Dispatch, SetStateAction } from "react";
import type { Book } from "../types/book";

interface BookFormProps {
  form: Book;
  setForm: Dispatch<SetStateAction<Book>>;
  editingId: number | null;
  handleSubmit: () => Promise<void>;
  setIsFormOpen: Dispatch<SetStateAction<boolean>>;
}

const BookForm: React.FC<BookFormProps> = ({
  form,
  setForm,
  editingId,
  handleSubmit,
  setIsFormOpen,
}) => {

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await handleSubmit();
    setIsFormOpen(false);
    alert("Book saved successfully!");
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-white w-full max-w-4xl p-8 rounded-2xl shadow-2xl relative">

        <button
          onClick={() => setIsFormOpen(false)}
          className="absolute top-7 right-8 text-gray-500 hover:text-red-500 text-xl font-extrabold cursor-pointer"
        >
          ✕
        </button>

        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          {editingId ? "Update Book" : "Add New Book"}
        </h2>

        <form onSubmit={onSubmit} className="space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {["isbn", "title", "category", "author", "publication"].map(
              (key) => (
                <div key={key}>
                  <label className="block mb-2 text-sm text-gray-600 capitalize">
                    {key}
                  </label>

                  <input
                    type="text"
                    name={key}
                    value={(form as any)[key]}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              ),
            )}

          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition cursor-pointer"
          >
            {editingId ? "Update Book" : "Save Book"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default BookForm;