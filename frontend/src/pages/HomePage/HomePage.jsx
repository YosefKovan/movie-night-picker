import "./HomePage.css";
import Navbar from "../../components/Navbar/Navbar";
import MovieCard from "../../components/MovieCard/MovieCard";
import useStore from "../../store/useStore";
import useDebounce from "../../hooks/useDebounce";
import { useState, useEffect } from "react";

function HomePage() {
  const movies = useStore((state) => state.movies);
  const [value, setValue] = useState("");
  const filterValue = useDebounce(value, 2000);
  const [moviesToDisplay, setMoviesToDisplay] = useState([]);


  useEffect(() => {
    
    if (filterValue === "") {
      setMoviesToDisplay(movies);
      return;
    }

    const filtered = movies.filter((movie) => {
      return (movie.Title.toLowerCase().startsWith(filterValue) ||
      movie.Genre.toLowerCase().startsWith(filterValue));
    });

    setMoviesToDisplay(filtered);
  }, [filterValue, movies]);



  return (
    <main className="home-page">
      <Navbar setValue={setValue} value={value} />
      <section className="cards-section">
        {moviesToDisplay.map((movie) => (
          <MovieCard key={movie.imdbID} {...movie} />
        ))}
      </section>
    </main>
  );
}

export default HomePage;
