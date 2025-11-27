"use client";
import React, { useEffect, useState } from "react";

type Item = { id: number; name: string };

export default function Autocomplete({
  fetchUrl = "/api/departments",
  onSelect,
}: {
  fetchUrl?: string;
  onSelect: (item: Item) => void;
}) {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!q) {
      setItems([]);
      return;
    }
    let cancel = false;
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${fetchUrl}?name_like=${encodeURIComponent(q)}&_limit=10`
        );
        const data = await res.json();
        if (!cancel) setItems(data);
      } catch {
        if (!cancel) setItems([]);
      } finally {
        if (!cancel) setLoading(false);
      }
    }, 300);
    return () => {
      cancel = true;
      clearTimeout(t);
    };
  }, [q, fetchUrl]);

  return (
    <div style={{ position: "relative" }}>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="type to search..."
      />
      {loading && <div>Loading…</div>}
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {items.map((it) => (
          <li key={it.id}>
            <button
              type="button"
              onClick={() => {
                onSelect(it);
                setQ(it.name);
                setItems([]);
              }}>
              {it.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
