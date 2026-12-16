
"use client";

import { useState } from "react";
import "./catalog.css";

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
    ...new Set(comics.map((comic) => comic.publisher)),
  ];

  const genres = [
    ...new Set(
      comics.map((comic) => comic.genre).filter(Boolean)
    ),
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
      previous.filter(
        (comic) => comic.id !== deletingComic.id
      )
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


    return (
      searchMatch &&
      publisherMatch &&
      genreMatch
    );
  });

  const clearFilters = () => {
    setSearch("");
    setPublisherFilter("");
    setGenreFilter("");
  };

  return (
    <main className="catalog">
      <SummaryCards
        comics={comics}
        customerCount={initialCustomers.length}
        orderCount={initialOrders.length}
      />

      <h1>Catalog management</h1>

      <div className="catalog-toolbar">
        <h2>Comics ({filteredComics.length})</h2>

        <button
          className="catalog-btn"
          onClick={() => {
            setEditingComic(null);
            setShowForm(true);
          }}
        >
          Add New Comic
        </button>
      </div>

      <div className="catalog-search">
        <label htmlFor="comic-search">
          Search comics
        </label>

        <input
          id="comic-search"
          type="text"
          placeholder="Search by name, author or publisher"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="catalog-filters">
        <label htmlFor="publisher-filter">
          Publisher:
        </label>

        <select
          id="publisher-filter"
          value={publisherFilter}
          onChange={(e) =>
            setPublisherFilter(e.target.value)
          }
        >
          <option value="">All publishers</option>

          {publishers.map((publisher) => (
            <option key={publisher} value={publisher}>
              {publisher}
            </option>
          ))}
        </select>

        <label htmlFor="genre-filter">
          Genre:
        </label>

        <select
          id="genre-filter"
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

        <button
          className="catalog-btn catalog-btn--secondary"
          onClick={clearFilters}
        >
          Clear Filters
        </button>
      </div>

      {showForm && (
        <ComicForm
          onAdd={addComic}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="catalog-table-wrap">
        <table className="catalog-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Publisher</th>
              <th>Genre</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredComics.length > 0 ? (
              filteredComics.map((comic) => (
                <tr key={comic.id}>
                  <td>{comic.title}</td>
                  <td>{comic.publisher}</td>
                  <td>{comic.genre || "—"}</td>
                  <td>{comic.price} €</td>

                  <td>
                    <div className="catalog-row-actions">
                      <button
                        className="catalog-btn catalog-btn--secondary catalog-btn--small"
                        onClick={() =>
                          setSelectedComic(comic)
                        }
                      >
                        Select
                      </button>

                      <button
                        className="catalog-btn catalog-btn--small"
                        onClick={() =>
                          setEditingComic(comic)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="catalog-btn catalog-btn--danger catalog-btn--small"
                        onClick={() =>
                          setDeletingComic(comic)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">
                  No comics matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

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
        <section className="catalog-details-section">
          <h2>{selectedComic.title}</h2>

          <dl className="catalog-details">
            <dt>Author</dt>
            <dd>{selectedComic.author}</dd>

            <dt>Publisher</dt>
            <dd>{selectedComic.publisher}</dd>

            <dt>Released</dt>
            <dd>{selectedComic.year}</dd>

            <dt>Genre</dt>
            <dd>{selectedComic.genre || "—"}</dd>

            <dt>Price</dt>
            <dd>{selectedComic.price} €</dd>

            <dt>Stock</dt>
            <dd>{selectedComic.stock}</dd>

            <dt>Condition</dt>
            <dd>{selectedComic.condition || "—"}</dd>
          </dl>

          <button
            className="catalog-btn catalog-btn--secondary"
            onClick={() => setSelectedComic(null)}
          >
            Close
          </button>
        </section>
      )}
    </main>
  );
}
