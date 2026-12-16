
"use client";

import { useState } from "react";

const emptyForm = {
  title: "",
  author: "",
  publisher: "",
  year: "",
  genre: "",
  price: "",
  stock: "",
};

export default function ComicForm({
  onAdd,
  onUpdate,
  onCancel,
  initialData = null,
}) {
  const [formData, setFormData] = useState(() => ({
    ...emptyForm,
    ...(initialData || {}),
    year: initialData?.year?.toString() || "",
    price: initialData?.price?.toString() || "",
    stock: initialData?.stock?.toString() || "",
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.author.trim() ||
      !formData.publisher.trim()
    ) {
      alert("Fill required fields.");
      return;
    }

    const price = Number(formData.price);
    const stock = Number(formData.stock);
    const year = Number(formData.year);

    if (formData.price === "" || !Number.isFinite(price) || price < 0) {
      alert("Add a valid price.");
      return;
    }

    if (
      formData.year === "" ||
      !Number.isInteger(year) ||
      year < 1 ||
      year > new Date().getFullYear()
    ) {
      alert("Add a valid release year.");
      return;
    }

    const comicData = {
      ...formData,
      year,
      price,
      stock,
    };

    if (initialData) {
      onUpdate({
        ...comicData,
        id: initialData.id,
      });
    } else {
      onAdd({
        ...comicData,
        id: Date.now(),
      });
    }
  };

  return (
    <section>
      <h2>
        {initialData ? "Edit comic" : "Add new comic"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name *</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Author *</label>
          <input
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Publisher *</label>
          <input
            name="publisher"
            value={formData.publisher}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Year *</label>
          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Genre</label>
          <input
            name="genre"
            value={formData.genre}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Price (€) *</label>
          <input
            type="number"
            name="price"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Condition</label>
          <select
            name="condition"
            value={formData.condition}
            onChange={handleChange}
          >
            <option value="New">New</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
            <option value="Poor">Poor</option>
          </select>
        </div>


        <button type="submit">
          {initialData ? "Save Changes" : "Add Comic"}
        </button>

        <button type="button" onClick={onCancel}>
          Peruuta
        </button>
      </form>
    </section>
  );
}
