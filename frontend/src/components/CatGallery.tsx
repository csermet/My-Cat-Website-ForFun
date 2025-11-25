import { useEffect, useState } from "react";
import "./CatGallery.css";

interface CatPhoto {
  id: string;
  filename: string;
  url: string;
  title: string;
}

function CatGallery() {
  const [cats, setCats] = useState<CatPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCat, setSelectedCat] = useState<CatPhoto | null>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    loadCats();
  }, []);

  const loadCats = async () => {
    try {
      const response = await fetch("/api/cats");
      const data = await response.json();
      setCats(data);
    } catch (err) {
      setError("Kedi fotoğrafları yüklenemedi");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Kedi fotoğrafları yükleniyor...</p>
      </div>
    );
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (cats.length === 0) {
    return (
      <div className="no-cats">
        <h2>Henüz kedi fotoğrafı yok!</h2>
        <p>backend/static/cats/ klasörüne fotoğraf yükleyin</p>
      </div>
    );
  }

  return (
    <div className="cat-gallery">
      <div className="gallery-header">
        <h1>🐱 Kedi Galerim</h1>
        <p className="cat-count">{cats.length} sevimli fotoğraf</p>
      </div>

      <div className="gallery-grid">
        {cats.map((cat) => (
          <div
            key={cat.id}
            className="gallery-item"
            onClick={() => setSelectedCat(cat)}
          >
            <img
              src={cat.url}
              alt={cat.title}
              loading="lazy"
            />
            <div className="gallery-item-overlay">
              <span>{cat.title}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedCat && (
        <div className="lightbox" onClick={() => setSelectedCat(null)}>
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedCat(null)}
            >
              ×
            </button>
            <img
              src={selectedCat.url}
              alt={selectedCat.title}
            />
            <h3>{selectedCat.title}</h3>
          </div>
        </div>
      )}
    </div>
  );
}

export default CatGallery;
