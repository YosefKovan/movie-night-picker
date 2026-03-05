import "./HomePage.css";
import Navbar from "../../components/Navbar/Navbar";
import useFetch from "../../hooks/useFetch";
import MovieCard from "../../components/MovieCard/MovieCard";
import useStore from "../../store/useStore";


function HomePage(){
    
    const movies = useStore((state)=>state.movies);

         
    return(
        <main className="home-page">
         <Navbar/>
         <section className="cards-section">
            {movies.map((movie)=><MovieCard key={movie.imdbID} {...movie}/>)}
         </section>
        </main>
       
    )

}

export default HomePage;