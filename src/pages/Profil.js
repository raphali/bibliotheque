import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import BookCard from "../components/card";

function Profil({ livres, setLivres }) {
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("Tous");

  const favoris = livres.filter(l => l.favorite);
  const genres = ["Tous", ...Array.from(new Set(favoris.map(l => l.genre)))];

  const handleFavorite = (id) => {
    setLivres(prev =>
      prev.map(l => l.id === id ? { ...l, favorite: !l.favorite } : l)
    );

  };

  const handleLike = (id) => {
    setLivres(prev =>
      prev.map(l =>
        l.id === id
          ? { ...l, like: l.liked ? l.like - 1 : l.like + 1, liked: !l.liked }
          : l
      )
    );
  };

  const displayed = favoris.filter(l => {
    const matchSearch = l.nom.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genreFilter === "Tous" || l.genre === genreFilter;
    return matchSearch && matchGenre;
  });

  return (
    <div className="app">
      <header className="header">
        <div>
          <div className="header-subtitle">Ma collection personnelle</div>
          <h1 className="header-title">Mes <span>Favoris</span></h1>
        </div>
        <nav className="nav">
          <Link to="/" className="nav-btn">Accueil</Link>
          <Link to="/profile" className="nav-btn active">
            ★ Favoris ({favoris.length})
          </Link>
        </nav>
      </header>

      <div className="controls">
        <input
          className="search-input"
          placeholder="Rechercher dans mes favoris..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="genre-filters">
          {genres.map(g => (
            <button
              key={g}
              className={`genre-btn ${genreFilter === g ? "active" : ""}`}
              onClick={() => setGenreFilter(g)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="section-label">
        Mes favoris · {displayed.length}
      </div>

      <div className="grid">
        {displayed.length === 0 ? (
          <div className="empty">
            {favoris.length === 0
              ? "Aucun favori pour l'instant…"
              : "Aucun favori trouvé pour cette recherche."}
          </div>
        ) : (
          displayed.map(livre => (
            <BookCard
              key={livre.id}
              livre={livre}
              onLike={handleLike}
              onFavorite={handleFavorite}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Profil;