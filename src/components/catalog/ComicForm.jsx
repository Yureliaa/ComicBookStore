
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
  condition: "Good",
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

    if (
      formData.price === "" ||
      !Number.isFinite(price) ||
      price < 0
    ) {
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

    if (
      formData.stock === "" ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      alert("Add a valid stock quantity.");
      return;
    }

    const comicData = {
      ...formData,
      title: formData.title.trim(),
      author: formData.author.trim(),
      publisher: formData.publisher.trim(),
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
    <section className="catalog-form-section">
      <h2>
        {initialData ? "Edit comic" : "Add new comic"}
      </h2>

      <form className="catalog-form" onSubmit={handleSubmit}>
        <div className="catalog-field">
          <label htmlFor="comic-title">Name *</label>
          <input
            id="comic-title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="catalog-field">
          <label htmlFor="comic-author">Author *</label>
          <input
            id="comic-author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>

        <div className="catalog-field">
          <label htmlFor="comic-publisher">Publisher *</label>
          <input
            id="comic-publisher"
            name="publisher"
            value={formData.publisher}
            onChange={handleChange}
            required
          />
        </div>

        <div className="catalog-field">
          <label htmlFor="comic-year">Year *</label>
          <input
            id="comic-year"
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
          />
        </div>

        <div className="catalog-field">
          <label htmlFor="comic-genre">Genre</label>
          <input
            id="comic-genre"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
          />
        </div>

        <div className="catalog-field">
          <label htmlFor="comic-price">Price (€) *</label>
          <input
            id="comic-price"
            type="number"
            name="price"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="catalog-field">
          <label htmlFor="comic-stock">Stock quantity *</label>
          <input
            id="comic-stock"
            type="number"
            name="stock"
            min="0"
            step="1"
            value={formData.stock}
            onChange={handleChange}
            required
          />
        </div>

        <div className="catalog-field">
          <label htmlFor="comic-condition">Condition</label>
          <select
            id="comic-condition"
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

        <div className="catalog-actions">
          <button className="catalog-btn" type="submit">
            {initialData ? "Save Changes" : "Add Comic"}
          </button>

          <button
            className="catalog-btn catalog-btn--secondary"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
