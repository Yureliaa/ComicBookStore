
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
      alert("Täytä kaikki pakolliset kentät.");
      return;
    }

    const price = Number(formData.price);
    const stock = Number(formData.stock);
    const year = Number(formData.year);

    if (formData.price === "" || !Number.isFinite(price) || price < 0) {
      alert("Anna kelvollinen hinta.");
      return;
    }

    if (
      formData.stock === "" ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      alert("Anna kelvollinen varastosaldo.");
      return;
    }

    if (
      formData.year === "" ||
      !Number.isInteger(year) ||
      year < 1 ||
      year > new Date().getFullYear()
    ) {
      alert("Anna kelvollinen julkaisuvuosi.");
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
        {initialData ? "Muokkaa sarjakuvaa" : "Lisää uusi sarjakuva"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nimi *</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Kirjoittaja *</label>
          <input
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Kustantaja *</label>
          <input
            name="publisher"
            value={formData.publisher}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Julkaisuvuosi *</label>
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
          <label>Hinta (€) *</label>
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
          <label>Varastosaldo *</label>
          <input
            type="number"
            name="stock"
            min="0"
            step="1"
            value={formData.stock}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Kunto</label>
          <select
            name="condition"
            value={formData.condition}
            onChange={handleChange}
          >
            <option value="Uusi">Uusi</option>
            <option value="Hyvä">Hyvä</option>
            <option value="Tyydyttävä">Tyydyttävä</option>
            <option value="Heikko">Heikko</option>
          </select>
        </div>


        <button type="submit">
          {initialData ? "Tallenna muutokset" : "Lisää sarjakuva"}
        </button>

        <button type="button" onClick={onCancel}>
          Peruuta
        </button>
      </form>
    </section>
  );
}
