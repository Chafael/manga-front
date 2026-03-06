import SearchBar from "@/components/SearchBar";

export default function Home() {
  return (
    <main className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Explore the <span className="text-gradient">Manga</span> Universe
          </h1>
          <p className="hero-subtitle">
            Search for your favorite series, find new stories, and track your reading list.
          </p>
          <div className="search-container">
            <SearchBar variant="hero" />
          </div>
        </div>
      </div>
    </main>
  );
}
