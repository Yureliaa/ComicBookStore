
"use client";

import { useState } from "react";
import comicsData from "@/data/comics.json";
import ComicForm from "@/components/catalog/ComicForm";
import DeleteConfirmation from "@/components/catalog/DeleteConfirmation";

export default function CatalogPage() {
  const [comics, setComics] = useState(comicsData);
  const [search, setSearch] = useState("");
  const [publisherFilter, setPublisherFilter] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [stockFilter, setStockFilter] = useState("");
  const [selectedComic, setSelectedComic] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editingComic, setEditingComic] = useState(null);
  const [deletingComic, setDeletingComic] = useState(null);

  const publishers = [
    ...new Set(comics.map((comic) => comic.publisher))
  ];

  const genres = [
    ...new Set(comics.map((comic) => comic.genre).filter(Boolean))
  ];

  const addComic = (newComic) => {
    setComics((previous) => [...previous, newComic]);
    setShowForm(false);
  };

  const updateComic = (updatedComic) => {
    setComics((previous) =>
      previous.map((comic) =>
        comic.id === updatedComic.id ? updatedComic : comic
      )
    );

    setEditingComic(null);

    if (selectedComic?.id === updatedComic.id) {
      setSelectedComic(updatedComic);
    }
  };

  const confirmDelete = () => {
    if (!deletingComic) return;

    setComics((previous) =>
      previous.filter((comic) => comic.id !== deletingComic.id)
    );

    if (selectedComic?.id === deletingComic.id) {
      setSelectedComic(null);
    }

    if (editingComic?.id === deletingComic.id) {
      setEditingComic(null);
    }

    setDeletingComic(null);
  };

  const filteredComics = comics.filter((comic) => {
    const searchTerm = search.toLowerCase();

    const searchMatch =
      comic.title.toLowerCase().includes(searchTerm) ||
      comic.author.toLowerCase().includes(searchTerm) ||
      comic.publisher.toLowerCase().includes(searchTerm);

    const publisherMatch =
      publisherFilter === "" ||
      comic.publisher === publisherFilter;

    const genreMatch =
      genreFilter === "" ||
      comic.genre === genreFilter;

    const stockMatch =
      stockFilter === "" ||
      (stockFilter === "available" && comic.stock > 0) ||
      (stockFilter === "outOfStock" && comic.stock === 0);

    return (
      searchMatch &&
      publisherMatch &&
      genreMatch &&
      stockMatch
    );
  });

  const clearFilters = () => {
    setSearch("");
    setPublisherFilter("");
    setGenreFilter("");
    setStockFilter("");
  };

  return (
    <main>
      <h1>Katalogin hallinta</h1>

      <h2>Sarjakuvat ({filteredComics.length})</h2>

      <div>
        <input
          type="text"
          placeholder="Hae nimellä, kirjoittajalla tai kustantajalla..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div>
        <label>Kustantaja: </label>

        <select
          value={publisherFilter}
          onChange={(e) => setPublisherFilter(e.target.value)}
        >
          <option value="">Kaikki kustantajat</option>
          {publishers.map((publisher) => (
            <option key={publisher} value={publisher}>
              {publisher}
            </option>
          ))}
        </select>

        <label> Genre: </label>

        <select
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
        >
          <option value="">Kaikki genret</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>

        <label> Varasto: </label>

        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
        >
          <option value="">Kaikki</option>
          <option value="available">Varastossa</option>
          <option value="outOfStock">Loppuunmyyty</option>
        </select>

        <button onClick={clearFilters}>
          Tyhjennä suodattimet
        </button>

        <button onClick={() => {
          setEditingComic(null);
          setShowForm(true);
        }}>
          Lisää uusi sarjakuva
        </button>
      </div>

      {showForm && (
        <ComicForm
          onAdd={addComic}
          onCancel={() => setShowForm(false)}
        />
      )}

      <table>
        <thead>
          <tr>
            <th>Nimi</th>
            <th>Kirjoittaja</th>
            <th>Kustantaja</th>
            <th>Genre</th>
            <th>Hinta</th>
            <th>Varasto</th>
            <th>Toiminnot</th>
          </tr>
        </thead>

        <tbody>
          {filteredComics.length > 0 ? (
            filteredComics.map((comic) => (
              <tr key={comic.id}>
                <td>{comic.title}</td>
                <td>{comic.author}</td>
                <td>{comic.publisher}</td>
                <td>{comic.genre}</td>
                <td>{comic.price} €</td>
                <td>{comic.stock}</td>

                <td>
                  <button onClick={() => setSelectedComic(comic)}>
                    Näytä
                  </button>

                  <button onClick={() => setEditingComic(comic)}>
                    Muokkaa
                  </button>

                  <button onClick={() => setDeletingComic(comic)}>
                    Poista
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">
                Ei hakuehtoja vastaavia sarjakuvia.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {editingComic && (
        <ComicForm
          key={editingComic.id}
          initialData={editingComic}
          onUpdate={updateComic}
          onCancel={() => setEditingComic(null)}
        />
      )}

      <DeleteConfirmation
        comic={deletingComic}
        onConfirm={confirmDelete}
        onCancel={() => setDeletingComic(null)}
      />


      {selectedComic && (
        <section>
          <h2>{selectedComic.title}</h2>
          <p>Kirjoittaja: {selectedComic.author}</p>
          <p>Kustantaja: {selectedComic.publisher}</p>
          <p>Julkaisuvuosi: {selectedComic.year}</p>
          <p>Genre: {selectedComic.genre}</p>
          <p>Hinta: {selectedComic.price} €</p>
          <p>Varasto: {selectedComic.stock}</p>

          <button onClick={() => setSelectedComic(null)}>
            Sulje
          </button>
        </section>
      )}
    </main>
  );
}
