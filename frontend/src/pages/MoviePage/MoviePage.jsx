import "./MoviePage.css";
import { useParams } from "react-router";
import useStore from "../../store/useStore";
import MoviePageCard from "../../components/MoviePageCard/MoviePageCard";

function MoviePage(){

    const {imdbID} = useParams();
    const movies = useStore((state=>state.movies))
    
    function findMovie(){
        return movies.find((movie)=>movie.imdbId === imdbID)
    }


    return(
        <section>
            <div className="top">

            </div>
            <div className="bottom">
                <MoviePageCard {...findMovie()}/>
            </div>
        </section>
    )

}

export default MoviePage;