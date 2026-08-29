import React, { useState, useEffect } from "react";

export function showToast(message, duration = 2400) {
  const event = new CustomEvent("idims-toast", {
    detail: { message, duration }
  });
  window.dispatchEvent(event);
}

export function cs(featureName) {
  showToast(`${featureName} — Coming Soon`);
}

export default function Toast() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    function handleToast(e) {
      setToast(e.detail.message);
      const timer = setTimeout(() => {
        setToast(null);
      }, e.detail.duration || 2400);

      return () => clearTimeout(timer);
    }

    window.addEventListener("idims-toast", handleToast);
    return () => window.removeEventListener("idims-toast", handleToast);
  }, []);

  if (!toast) return null;

  return (
    <div id="idims-toast">
      <span>{toast}</span>
    </div>
  );
}
