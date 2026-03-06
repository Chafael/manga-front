import Image from "next/image";

interface MangaCardProps {
  manga: {
    mal_id: number;
    title: string;
    images: {
      webp: {
        image_url: string;
      };
    };
    chapters?: number;
    status: string;
    score?: number;
  };
}

export default function MangaCard({ manga }: MangaCardProps) {
  return (
    <div className="manga-card">
      <div className="image-container">
        <Image
          src={manga.images.webp.image_url}
          alt={manga.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="manga-image"
        />
        {manga.score && (
          <div className="score-badge">★ {manga.score}</div>
        )}
      </div>
      <div className="info">
        <h3 className="title">{manga.title}</h3>
        <p className="status">{manga.status} • {manga.chapters ?? "?"} Chs</p>
      </div>
    </div>
  );
}
