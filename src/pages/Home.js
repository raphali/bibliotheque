import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import BookCard from "../components/card";

const livresInitiaux = [
  { id: 1, nom: "Le Seigneur des Anneaux", description: "Une épopée fantastique en Terre du Milieu", genre: "Fantasy", like: 150, favorite: false },
  { id: 2, nom: "1984", description: "Un roman dystopique sur la surveillance de masse", genre: "Science-Fiction", like: 89, favorite: false },
  { id: 3, nom: "Orgueil et Préjugés", description: "Une histoire d'amour dans l'Angleterre du 19e siècle", genre: "Romance", like: 67, favorite: false },
  { id: 4, nom: "Dune", description: "Une saga de science-fiction sur la planète Arrakis", genre: "Science-Fiction", like: 120, favorite: false },
  { id: 5, nom: "Harry Potter", description: "Les aventures d'un jeune sorcier", genre: "Fantasy", like: 200, favorite: false },
  { id: 6, nom: "Sherlock Holmes", description: "Les enquêtes du célèbre détective", genre: "Policier", like: 95, favorite: false },
  { id: 7, nom: "Le Petit Prince", description: "Un conte poétique et philosophique", genre: "Conte", like: 180, favorite: false },
  { id: 8, nom: "Fondation", description: "Le déclin d'un empire galactique", genre: "Science-Fiction", like: 75, favorite: false }
];

function Home({ livres, setLivres }) {
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("Tous");

  const genres = ["Tous", ...Array.from(new Set(livresInitiaux.map(l => l.genre)))];

  const handleLike = (id) => {
    setLivres(prev =>
      prev.map(l =>
        l.id === id
          ? { ...l, like: l.liked ? l.like - 1 : l.like + 1, liked: !l.liked }
          : l
      )
    );
  };

  const handleFavorite = (id) => {
    setLivres(prev =>
      prev.map(l => l.id === id ? { ...l, favorite: !l.favorite } : l)
    );
  };

  const displayed = livres.filter(l => {
    const matchSearch = l.nom.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genreFilter === "Tous" || l.genre === genreFilter;
    return matchSearch && matchGenre;
  });

  return (
    <div className="app">
      <header className="header">

        <div>
          <div className="header-subtitle">Ma collection personnelle</div>
          <h1 className="header-title">Ma <span>Biblio</span>thèque</h1>
        </div>
        <nav className="nav">
          <Link to="/" className="nav-btn active">Accueil</Link>
          <Link to="/profile" className="nav-btn">
            ★ Favoris ({livres.filter(l => l.favorite).length})
            
          </Link>
        </nav>

      </header>

      <div className="controls">
        <input
          className="search-input"
          placeholder="Rechercher un livre..."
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
        {displayed.length} livre{displayed.length > 1 ? "s" : ""}
      </div>

      <div className="grid">
        {displayed.length === 0 ? (
          <div className="empty">Aucun livre trouvé.</div>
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

export default Home;