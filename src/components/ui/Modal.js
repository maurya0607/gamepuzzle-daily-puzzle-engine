"use client";

export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-[var(--bs-bg)] p-6 rounded-xl w-11/12 md:w-1/2 lg:w-1/3 shadow-xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl font-bold text-[var(--bs-text)]"
        >
          &times;
        </button>

        {title && <h2 className="text-2xl font-bold mb-4">{title}</h2>}
        <div>{children}</div>

        <div className="mt-4 text-right">
          <button
            onClick={onClose}
            className="bg-[var(--bs-secondary)] text-black px-4 py-2 rounded"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
