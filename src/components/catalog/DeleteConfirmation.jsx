
"use client";

export default function DeleteConfirmation({
  comic,
  onConfirm,
  onCancel,
}) {
  if (!comic) return null;

  return (
    <section>
      <h2>Vahvista poistaminen</h2>

      <p>
        Haluatko varmasti poistaa sarjakuvan:
        <strong> {comic.title}</strong>?
      </p>

      <p>Tätä toimintoa ei voi peruuttaa.</p>

      <button onClick={onConfirm}>
        Kyllä, poista
      </button>

      <button onClick={onCancel}>
        Peruuta
      </button>
    </section>
  );
}
