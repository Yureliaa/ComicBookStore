
"use client";

export default function DeleteConfirmation({
  comic,
  onConfirm,
  onCancel,
}) {
  if (!comic) return null;

  return (
    <div className="catalog-overlay">
      <section
        className="catalog-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
      >
        <h2 id="delete-dialog-title">
          Confirm Deletion
        </h2>

        <p>
          Do you really want to delete:
          <strong> {comic.title}</strong>?
        </p>

        <div className="catalog-dialog-actions">
          <button
            className="catalog-btn catalog-btn--danger"
            onClick={onConfirm}
          >
            Delete
          </button>

          <button
            className="catalog-btn catalog-btn--secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </section>
    </div>
  );
}
