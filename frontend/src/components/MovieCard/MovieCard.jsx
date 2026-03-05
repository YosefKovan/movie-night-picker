import "./MovieCard.css";
import { Link } from "react-router";

function MovieCard({ Year, Title, Runtime, Genre, Language, Images, imdbID, Poster }) {
  return (
    <div className="movie-card">
      <div className="img-container">
        <h2>{Title}</h2>
        <img src={Images[0]} />
      </div>
      <section className="bottom-card-section">
        <ul>
          <li>
            <div>Year</div>
            <div>{Year}</div>
          </li>
          <li>
            <div>Runtime</div>
            <div>{Runtime}</div>
          </li>
          <li>
            <div>Genre</div>
            <div>{Genre}</div>
          </li>
          <li>
            <div>Language</div>
            <div>{Language}</div>
          </li>
        </ul>
        <Link className="card-btn" to={`/movie/${imdbID}`}>Select Seats</Link>
      </section>
    </div>
  );
}

export default MovieCard;
