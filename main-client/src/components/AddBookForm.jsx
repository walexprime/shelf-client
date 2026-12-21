import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import FormField from "./FormField";
import { genres, statusOptions } from "../constants";

const emptyForm = {
  title: "",
  author: "",
  genre: genres[0],
  pages: "",
  status: "want to read",
  description: "",
  pagesRead: 0,
  rating: 0,
  isFavorite: false,
  coverUrl: "",
};

function validate(form) {
  const errors = {};

  if (!form.title.trim()) errors.title = "Title is required.";
  if (!form.author.trim()) errors.author = "Author is required.";

  const pages = Number(form.pages);
  if (!form.pages) errors.pages = "Page count is required.";
  else if (!Number.isInteger(pages) || pages < 1 || pages > 5000)
    errors.pages = "Enter a whole number between 1 and 5000.";

  const pagesRead = Number(form.pagesRead);
  if (!Number.isInteger(pagesRead) || pagesRead < 0 || pagesRead > pages)
    errors.pagesRead = "Enter a whole number from 0 to the total page count.";

  const rating = Number(form.rating);
  if (!Number.isInteger(rating) || rating < 0 || rating > 5)
    errors.rating = "Rating must be a whole number from 0 to 5.";

  if (form.description.length > 2000)
    errors.description = "Keep the description under 2000 characters.";

  const coverUrl = form.coverUrl.trim();
  if (coverUrl.length > 500) {
    errors.coverUrl = "Cover URL must be 500 characters or fewer.";
  } else if (coverUrl) {
    try {
      const url = new URL(coverUrl);
      if (url.protocol !== "http:" && url.protocol !== "https:")
        errors.coverUrl = "Enter a valid HTTP or HTTPS URL.";
    } catch {
      errors.coverUrl = "Enter a valid HTTP or HTTPS URL.";
    }
  }

  return errors;
}

function inputClass(hasErrors) {
    return `rounded-md border px-3 py-2 text-sm focus:ring=2 focus:outline-none ${
        hasErrors 
        ? 'border-red-400 focus:ring-red-200'
        : 'border-gray-300 focus:ring-indigo-300'
    }`
}

function AddBookForm({ 
  onSubmit,
  initialValues = emptyForm,
  heading = 'Add a book',
  submitLabel="Add book"
 }) {
  const [form, setForm] = useState(() => ({ ...emptyForm, ...initialValues }));
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm(prev => {
      const next = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };

      if (name === "status") {
        if (value === "finished") next.pagesRead = Number(prev.pages);
        if (value === "want to read") next.pagesRead = 0;
      } else if (name === "pages" && next.status === "finished") {
        next.pagesRead = Number(value);
      }

      return next;
    });

    // Clear this field's error as soon as the user starts fixing it
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  }

 async function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validate(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true)

    try {
      // we wait, so the button stays disabled until the server answers 
      // on success the page navigates away, so there's nothing to reset.
      await onSubmit({
        title: form.title.trim(),
        author: form.author.trim(),
        genre: form.genre,
        pages: Number(form.pages),
        description: form.description.trim(),
        status: form.status,
        pagesRead: Number(form.pagesRead),
        rating: Number(form.rating),
        isFavorite: form.isFavorite,
        coverUrl: form.coverUrl.trim(),
      })
    }catch (error) {
      // Validation problems from API line up with our field names 
      const details = error.response?.data?.details
      if (details) setErrors(details)
    }finally  {
      setIsSubmitting(false)
    }
  

   
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mb-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
    >
      <h2 className="mb-4 text-lg font-semibold">{heading}</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Title" htmlFor="title" error={errors.title}>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Project Hail Mary"
            className={inputClass(errors.title)}
          />
        </FormField>

        <FormField label="Author" htmlFor="author" error={errors.author}>
          <input
            id="author"
            name="author"
            type="text"
            value={form.author}
            onChange={handleChange}
            placeholder="e.g. Andy Weir"
            className={inputClass(errors.author)}
          />
        </FormField>

        <FormField label="Genre" htmlFor="genre">
          <select
            name="genre"
            id="genre"
            value={form.genre}
            onChange={handleChange}
            className={inputClass(false)}
          >
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Pages" htmlFor="pages" error={errors.pages}>
          <input
            id="pages"
            name="pages"
            type="number"
            min="1"
            value={form.pages}
            onChange={handleChange}
            placeholder="e.g. 476"
            className={inputClass(errors.pages)}
          />
        </FormField>

        <FormField label="Pages read" htmlFor="pagesRead" error={errors.pagesRead}>
          <input
            id="pagesRead"
            name="pagesRead"
            type="number"
            min="0"
            max={form.pages || undefined}
            value={form.pagesRead}
            onChange={handleChange}
            className={inputClass(errors.pagesRead)}
          />
        </FormField>

        <FormField label="Rating (0-5)" htmlFor="rating" error={errors.rating}>
          <input
            id="rating"
            name="rating"
            type="number"
            min="0"
            max="5"
            step="1"
            value={form.rating}
            onChange={handleChange}
            className={inputClass(errors.rating)}
          />
        </FormField>
      </div>

      {/* Radio group */}
      <fieldset className="mt-4">
        <legend className="mb-1 text-sm font-medium text-gray-700">
          Status
        </legend>
        <div className="flex flex-wrap gap-4">
          {statusOptions.map((option) => (
            <label
              key={option}
              className="flex items-center gap-2 text-sm capitalize"
            >
              <input
                type="radio"
                name="status"
                value={option}
                checked={form.status === option}
                onChange={handleChange}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Textarea */}
      <div className="mt-4">
        <FormField
          label="Description (optional)"
          htmlFor="description"
          error={errors.description}
        >
          <textarea
            name="description"
            id="description"
            rows={3}
            value={form.description}
            onChange={handleChange}
            className={inputClass(errors.description)}
          />
          <span className="self-end text-xs text-gray-400">
            {form.description.length} / 2000
          </span>
        </FormField>
      </div>

      <div className="mt-4">
        <FormField label="Cover image URL (optional)" htmlFor="coverUrl" error={errors.coverUrl}>
          <input
            id="coverUrl"
            name="coverUrl"
            type="url"
            maxLength="500"
            value={form.coverUrl}
            onChange={handleChange}
            placeholder="https://example.com/cover.jpg"
            className={inputClass(errors.coverUrl)}
          />
        </FormField>
      </div>

      {/* Checkbox */}
      <label className="mt-4 flex items-center gap-2 text-sm">
          <input 
            type="checkbox"
            name="isFavorite"
            checked={form.isFavorite}
            onChange={handleChange} 
          />
          Mark as favorite
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-300 focus:outline-none"
      >
        <FaPlus size={12}/>
        {isSubmitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}


export default AddBookForm