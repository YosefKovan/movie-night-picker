import "./MoviePageCard.css"
import { Link } from "react-router";

function MoviePageCard(movieData){
    
    console.log(movieData);
    

    return(
        <section className="movie-page-card">
            <div className="card-top">
                <div className="img-container">
                   <img src={movieData.Images[0]}/>
                </div>
                <Link>Choose seats</Link>
            </div>
            <div className="card-bottom">
                <section className="bubbles">
                    <div>{movieData.imdbRating}</div>
                    <div>{movieData.imdbVotes}</div>
                    <div>{movieData.Metascore}</div>
                </section>
                <section className="story-section">
                    <h2>Story</h2>
                    <p>{movieData.Plot}</p>
                </section>
                <section className="year-id-section">
                    <div className="">
                        <h2>Movie ID</h2>
                        <span>{movieData.imdbID}</span>
                    </div>
                    <div className="">
                        <h2>Year</h2>
                        <span>{movieData.Year}</span>
                    </div>
                </section>
                <section className="btn-section">
                    <Link>Go to Seats</Link>
                    <Link>Back to list</Link>
                </section>
            </div>
        </section>
    )

}

export default MoviePageCard;