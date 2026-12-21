import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import FormField from "./Formfield";
import { genres, statusOptions } from "../constants";

const emptyForm = {
  title: "",
  author: "",
    genre: genres[0],
  pages: "",
  status: "want to read",
  description: "",
  isFavorite: false,
};

function validate(form) {
  const errors = {};

  if (!form.title.trim()) errors.title = "Title is required";
  if (!form.author.trim()) errors.author = "Author is required";

  const pages = Number(form.pages);
    if (!form.pages) errors.pages = "Pages count is required";
    else if (!Number.isInteger(pages) || pages < 1 || pages > 5000)
    errors.pages = " Enter a whole number between 1 and 5000";

  if (form.description.length > 300)
    errors.description = "Description should not exceed 300 characters";

  return errors;
}

function inputClass(hasError) {
    return `rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none ${
        hasError
            ? "border-red-300 focus:ring-red-200"
            : "border-gray-300 focus:ring-indigo-300"
    }`;
}

function AddBookForm({
    onSubmit,
    initialValue = emptyForm,
        heading = "Add a book",
        summitLabel = "Add book",
}) {
  const [form, setForm] = useState(initialValue);
  const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm((pre) => ({
      ...pre,
      [name]: type === "checkbox" ? checked : value,
    }));

    //clear this field's error as soon as the user starsts fixing it
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

        const newErrors = validate(form);
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
    }

        setIsSubmitting(true);
    try {
           await onSubmit({
                title: form.title.trim(),
                author: form.author.trim(),
                genre: form.genre,
                pages: Number(form.pages),
                description: form.description.trim(),
                status: form.status,
                isFavorite: form.isFavorite,

            });
    } finally {
            setIsSubmitting(false);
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
                     placeholder="e.g. Project Hail mary"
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
                         {genres.map(g => (
                             <option key={g} value={g}>
                                 {g}
                             </option>
                         ))}
                     </select>
                </FormField>

                 <FormField label="Pages" htmlFor="pages" error={errors.pages}>
                    <input
                     name="pages"
                     id="pages"
                     type="number"
                     min="1"
                     max="5000"
                     placeholder="e.g. 476" 
                     value={form.pages}
                     onChange={handleChange}
                     className={inputClass(errors.pages)}
                     />
                </FormField>
            </div>

            {/* Radio group */}
            <fieldset className="mt-4">
                <legend className="mb-1 text-sm font-medium text-gray-700">
                    status
                </legend>
                <div className="flex flex-wrap gap-4">
                    {statusOptions.map((option) => (
                        <label key={option} className="flex items-center gap-2 capitalize">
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

            {/* Text area */}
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
                    <span className="mt-1 block text-xs text-gray-400">
                        {form.description.length}/300 characters
                    </span>
                </FormField>
            </div>

            {/* check box */}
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
                 className="mt-4 inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-300 focus:outline-none disabled:opacity-50"
            >
                <FaPlus size={12}/>
                     {isSubmitting ? "Saving..." : summitLabel}
            </button>

        </form>
    );
}
export default AddBookForm;