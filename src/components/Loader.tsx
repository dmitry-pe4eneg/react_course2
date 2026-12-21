import { useState } from 'react';

export function Loader() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="loader-box">
      <span className="loader-spinner" />
      <span>Loading...</span>
      <button
        type="button"
        className="outline secondary loader-close"
        onClick={() => setIsOpen(false)}
        aria-label="Close"
      >
        ×
      </button>
    </div>
  );
}
