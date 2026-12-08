"use client";

import { useState } from "react";
import { STORES } from "./content";

// The store finder every drinks brand has. Any postcode finds the same three shops, because they
// are made up too, and the result says so. Nothing typed here leaves the page.

export default function FindUs() {
  const [where, setWhere] = useState<string | null>(null);
  const [text, setText] = useState("");

  return (
    <section id="find" className="pp-find" aria-labelledby="pp-find-h">
      <div className="pp-find-sign">
        <h2 id="pp-find-h" className="pp-find-h">
          Find Fizzerama! near you
        </h2>
        <p className="pp-find-intro">In the cooler at corner shops, delis and drive-ins.</p>
        <form
          className="pp-find-form"
          onSubmit={(e) => {
            e.preventDefault();
            setWhere(text.trim() || "you");
          }}
        >
          <label htmlFor="pp-zip" className="sr-only">
            Your postcode or town
          </label>
          <input
            id="pp-zip"
            className="pp-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Postcode or town"
            autoComplete="off"
            maxLength={40}
          />
          <button type="submit" className="pp-add">
            Find stores
          </button>
        </form>
      </div>

      <div className="pp-find-map" aria-live="polite">
        {where ? (
          <>
            <p className="pp-find-count">3 shops near {where}</p>
            <ol className="pp-stores">
              {STORES.map((s, i) => (
                <li key={s.name} className="pp-store">
                  <span className="pp-store-pin" aria-hidden>
                    {i + 1}
                  </span>
                  <span className="pp-store-name">{s.name}</span>
                  <span className="pp-store-st">
                    {s.street} · {s.miles} mi
                  </span>
                  <span className="pp-store-has">{s.has}</span>
                </li>
              ))}
            </ol>
            <p className="pp-find-fine">These shops are made up too, so they turn up wherever you search.</p>
          </>
        ) : (
          <p className="pp-find-empty">Type where you are, and the nearest coolers show up here.</p>
        )}
      </div>
    </section>
  );
}
