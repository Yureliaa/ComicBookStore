
"use client";

export default function DeleteConfirmation({
  comic,
  onConfirm,
  onCancel,
}) {
  if (!comic) return null;

  return (
    <section>
      <h2>Confirm Deletion</h2>

      <p>
        Do you really want to delete:
        <strong> {comic.title}</strong>?
      </p>

      <button onClick={onConfirm}>
        Delete
      </button>

      <button onClick={onCancel}>
        Cancel
      </button>
    </section>
  );
}
