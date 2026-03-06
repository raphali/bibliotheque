import "./card.css";

const genreConfig = {
  "Fantasy": { color: "#7C3AED" },
  "Science-Fiction": { color: "#0369A1" },
  "Romance": { color: "#BE185D" },
  "Policier": { color: "#374151" },
  "Conte": { color: "#B45309" },
};

function BookCard({ livre, onLike, onFavorite }) {
  const config = genreConfig[livre.genre] || { color: "#374151" };
  return (
    <div className="card">
      <div className="card-accent" style={{ background: config.color }} />
      <div className="card-body">
        <span className="card-genre" style={{  color: config.color }}>
          {livre.genre}
        </span>
        <div className="card-title">{livre.nom}</div>
        <div className="card-desc">{livre.description}</div>
      </div>
      <div className="card-footer">
        <div className="card-actions">
          <button
            className={`action-btn ${livre.liked ? "liked" : ""}`}
            onClick={() => onLike(livre.id)}
          >
            {livre.liked ? "♥" : "♡"} J'aime
          </button>
          <button
            className={`action-btn ${livre.favorite ? "faved" : ""}`}
            onClick={() => onFavorite(livre.id)}
          >
            {livre.favorite ? "★" : "☆"} Favoris
          </button>
        </div>
        <span className="like-count">{livre.like} likes</span>
      </div>
    </div>
  );
}

export default BookCard;