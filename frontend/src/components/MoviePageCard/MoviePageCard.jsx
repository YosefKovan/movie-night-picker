import "./MoviePageCard.css"
import { Link } from "react-router";

function MoviePageCard(movieData){
    

    return(
        <section className="movie-page-card">
            <div className="card-top">
                <div className="img-container">
                   <img src={movieData.Images[0]}/>
                </div>
                <Link className="button" to={`/seats/${movieData.imdbID}`}>Choose seats</Link>
            </div>
            <div className="card-bottom">
                <section className="bubbles-section">
                    <div className="bubble">IMDB : {movieData.imdbRating}</div>
                    <div className="bubble">VOTES : {movieData.imdbVotes}</div>
                    <div className="bubble">Metascore : {movieData.Metascore}</div>
                </section>
                <section className="story-section">
                    <h2>Story</h2>
                    <p>{movieData.Plot}</p>
                </section>
                <section className="year-id-section">
                    <div className="year-id-style">
                        <h2>Movie ID</h2>
                        <span>{movieData.imdbID}</span>
                    </div>
                    <div className="year-id-style">
                        <h2>Year</h2>
                        <span>{movieData.Year}</span>
                    </div>
                </section>
                <section className="btn-section">
                    <Link className="btn black-btn" to={`/seats/${movieData.imdbID}`}>Go to Seats</Link>
                    <Link className="btn grey-btn" to="/">Back to list</Link>
                </section>
            </div>
        </section>
    )

}

export default MoviePageCard;