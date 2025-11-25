import { useEffect, useState } from 'react';
import './App.css';
import CatGallery from './components/CatGallery';

interface CatPhoto {
  id: string;
  filename: string;
  url: string;
  title: string;
}

function App() {
  const [featuredCat, setFeaturedCat] = useState<CatPhoto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedCat = async () => {
      try {
        const response = await fetch('/api/cats');
        const cats = await response.json();
        if (cats.length > 0) {
          const randomIndex = Math.floor(Math.random() * cats.length);
          setFeaturedCat(cats[randomIndex]);
        }
      } catch (error) {
        console.error('Failed to load featured cat:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedCat();
  }, []);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <a href="/" className="logo">
            🐱 Nico Cat Gallery
          </a>
        </div>
      </nav>

      <main className="main-content">
        <div className="home">
          <div className="hero">
            <h1>🐾 Kedi Galerime Hoş Geldiniz 🐾</h1>
            <p className="hero-subtitle">Sevimli dostumun en güzel anları</p>
          </div>

          {!loading && featuredCat && (
            <div className="featured-cat">
              <h2>✨ Günün Kedisi</h2>
              <div className="featured-cat-card">
                <img
                  src={featuredCat.url}
                  alt={featuredCat.title}
                />
              </div>
            </div>
          )}

          <div className="features">
            <div className="feature-card">
              <div className="feature-emoji">🎨</div>
              <h3>Özenle Seçilmiş</h3>
              <p>Her fotoğraf özel bir anı temsil ediyor</p>
            </div>
            <div className="feature-card">
              <div className="feature-emoji">💝</div>
              <h3>Sevgiyle Paylaşıldı</h3>
              <p>En sevdiğim dostumun en güzel halleri</p>
            </div>
            <div className="feature-card">
              <div className="feature-emoji">🌟</div>
              <h3>Sürekli Güncelleniyor</h3>
              <p>Yeni anılar sürekli ekleniyor</p>
            </div>
          </div>

          <CatGallery />
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2024 Nico Cat Gallery</p>
      </footer>
    </div>
  );
}

export default App;
