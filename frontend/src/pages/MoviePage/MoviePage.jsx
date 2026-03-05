import "./MoviePage.css";
import { useParams } from "react-router";
import useStore from "../../store/useStore";
import MoviePageCard from "../../components/MoviePageCard/MoviePageCard";

function MoviePage(){

    const {imdbId} = useParams();
    const movies = useStore((state=>state.movies));
   
    return(
        <section>
            <div className="top">
            </div>
            <div className="bottom">
                <MoviePageCard {...movies.find((movie)=>String(movie.imdbID) === String(imdbId))}/>
            </div>
        </section>
    )

}

export default MoviePage;