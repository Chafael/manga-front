import SearchBar from "@/components/SearchBar";
import MangaCard from "@/components/MangaCard";
import { Suspense } from "react";
import LoadingSpinner from "@/components/LoadingSpinner";
import Link from "next/link";

interface SearchPageProps {
    searchParams: Promise<{ q?: string }>;
}

async function MangaResults({ q }: { q: string }) {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

    try {
        const response = await fetch(`${apiUrl}/mangas?q=${encodeURIComponent(q)}`, {
            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch manga");
        }

        const { data: mangas } = await response.json();

        if (!mangas || mangas.length === 0) {
            return (
                <div className="empty-state">
                    <h2>No results found for "{q}"</h2>
                    <p>Try searching with a different term.</p>
                </div>
            );
        }

        return (
            <div className="manga-grid">
                {mangas.map((manga: any) => (
                    <MangaCard key={manga.mal_id} manga={manga} />
                ))}
            </div>
        );
    } catch (error) {
        return (
            <div className="error-state">
                <h2>Oops! Something went wrong.</h2>
                <p>Make sure the backend API is running at {apiUrl}</p>
                <button className="btn" style={{ marginTop: '1rem' }}>Try Again</button>
            </div>
        );
    }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const { q } = await searchParams;

    if (!q) {
        return (
            <main className="search-page">
                <div className="container">
                    <header className="header">
                        <Link href="/" className="logo">Manga<span>Search</span></Link>
                        <SearchBar variant="header" />
                    </header>
                    <div className="empty-state">
                        <h2>Enter a search term to find manga</h2>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="search-page">
            <div className="container">
                <header className="header">
                    <Link href="/" className="logo">Manga<span>Search</span></Link>
                    <SearchBar variant="header" initialValue={q} />
                </header>

                <section className="results-section">
                    <h1 className="results-title">
                        Results for <span className="text-gradient">"{q}"</span>
                    </h1>

                    <Suspense fallback={<div className="loading-wrap"><LoadingSpinner /></div>}>
                        <MangaResults q={q} />
                    </Suspense>
                </section>
            </div>
        </main>
    );
}
