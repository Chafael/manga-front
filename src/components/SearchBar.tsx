"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface SearchBarProps {
  initialValue?: string;
  variant?: "hero" | "header";
}

export default function SearchBar({ initialValue = "", variant = "hero" }: SearchBarProps) {
  const [query, setQuery] = useState(initialValue);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className={`search-form ${variant}`}>
      <input
        type="text"
        placeholder="Search for manga..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
        autoFocus={variant === "hero"}
      />
      <button type="submit" className="btn search-btn">
        Search
      </button>
    </form>
  );
}
