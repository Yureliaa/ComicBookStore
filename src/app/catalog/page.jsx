
"use client";

import { useState } from "react";
import comicsData from "@/data/comics.json";
import ComicForm from "@/components/catalog/ComicForm";
import DeleteConfirmation from "@/components/catalog/DeleteConfirmation";
import SummaryCards from "@/components/SummaryCards";
import { initialCustomers } from "@/data/customers";
import { initialOrders } from "@/data/initialOrders";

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
      <SummaryCards
        comics={comics}
        customerCount={initialCustomers.length}
        orderCount={initialOrders.length}
      />
      <h1>Catalog management</h1>

      <h2>Comics ({filteredComics.length})</h2>

      <div>
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div>
        <label>Publisher: </label>

        <select
          value={publisherFilter}
          onChange={(e) => setPublisherFilter(e.target.value)}
        >
          <option value="">All publishers</option>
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
          <option value="">All genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>

        <button onClick={clearFilters}>
          Clear Filters
        </button>

        <button onClick={() => {
          setEditingComic(null);
          setShowForm(true);
        }}>
          Add New Comic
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
            <th>Name</th>
            <th>Author</th>
            <th>Publisher</th>
            <th>Genre</th>
            <th>Price</th>
            <th>Condition</th>
            <th>Actions</th>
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
                <td>{comic.condition}</td>

                <td>
                  <button onClick={() => setSelectedComic(comic)}>
                    Select
                  </button>

                  <button onClick={() => setEditingComic(comic)}>
                    Edit
                  </button>

                  <button onClick={() => setDeletingComic(comic)}>
                    Delete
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
          <p>Author: {selectedComic.author}</p>
          <p>Publisher: {selectedComic.publisher}</p>
          <p>Released: {selectedComic.year}</p>
          <p>Genre: {selectedComic.genre}</p>
          <p>Price: {selectedComic.price} €</p>
          <p>Condition: {selectedComic.condition}</p>

          <button onClick={() => setSelectedComic(null)}>
            Sulje
          </button>
        </section>
      )}
    </main>
  );
}
