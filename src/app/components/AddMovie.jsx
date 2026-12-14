
"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

const initialForm = {
  title: "",
  release_year: "",
  genre: "",
  poster_url: "",
  status: "watchlist",
};

export default function AddMovie({ onAdd }) {

  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function handleChange(e) {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.title.trim()) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      await onAdd({
        ...form,
        title: form.title.trim(),
        release_year: form.release_year
          ? Number(form.release_year)
          : null,
        rating: null,
        is_favourite: false,
      });

      setForm(initialForm);
      setIsOpen(false);
    } catch (error) {
      setSubmitError(error.message || "Could not save the movie.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputStyle =
    "w-full rounded-lg border border-outline bg-white " +
    "p-3 text-sm outline-none focus:border-primary";

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center justify-center
                   gap-2 rounded-xl bg-primary
                   px-5 py-3 text-sm font-medium
                   text-white hover:opacity-90"
      >
        <Plus size={18} />
        Add movie
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex
                        items-center justify-center
                        bg-black/30 p-4 backdrop-blur-sm">

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-movie-title"
            className="max-h-[90vh] w-full max-w-md
                       overflow-y-auto rounded-2xl
                       border border-outline
                       bg-background p-6 shadow-xl"
          >

            <div className="mb-6 flex items-center
                            justify-between">
              <h2
                id="add-movie-title"
                className="text-xl font-bold text-primary"
              >
                ✦ Add a new movie
              </h2>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close form"
              >
                <X size={21} className="text-muted" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {submitError && (
                <p role="alert" className="text-sm text-red-700">
                  {submitError}
                </p>
              )}

              <label className="block text-sm">
                Movie title
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Interstellar"
                  className={inputStyle}
                  required
                />
              </label>

              <label className="block text-sm">
                Release year
                <input
                  name="release_year"
                  type="number"
                  min="1888"
                  max="2100"
                  value={form.release_year}
                  onChange={handleChange}
                  placeholder="2014"
                  className={inputStyle}
                />
              </label>

              <label className="block text-sm">
                Genre
                <input
                  name="genre"
                  value={form.genre}
                  onChange={handleChange}
                  placeholder="Science fiction"
                  className={inputStyle}
                />
              </label>

              <label className="block text-sm">
                Poster URL
                <input
                  name="poster_url"
                  value={form.poster_url}
                  onChange={handleChange}
                  placeholder="https://..."
                  className={inputStyle}
                />
              </label>

              <label className="block text-sm">
                Watch status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="watchlist">
                    Watchlist
                  </option>
                  <option value="watching">
                    Watching
                  </option>
                  <option value="watched">
                    Watched
                  </option>
                </select>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl
                           bg-primary py-3
                           font-medium text-white
                           hover:opacity-90 disabled:cursor-not-allowed
                           disabled:opacity-60"
              >
                {isSubmitting ? "Saving..." : "Add to collection"}
              </button>

            </form>
          </div>
        </div>
      )}
    </>
  );
}
