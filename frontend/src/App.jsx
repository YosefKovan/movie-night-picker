import { useEffect } from 'react';
import './App.css'
import useFetch from './hooks/useFetch';
import HomePage from './pages/HomePage/HomePage'
import MoviePage from './pages/MoviePage/MoviePage';
import SeatPage from './pages/SeatPage/SeatPage';
import useStore from './store/useStore'
import { BrowserRouter, Routes, Route } from 'react-router';

const URL = "http://localhost:3000/movies"

function App() {
  
  const { isLoading, apiData, serverError } = useFetch(URL);
  const setMovies = useStore((state)=>state.setMovies);
  
  useEffect(()=>{

    if(!isLoading && !serverError && apiData){
     setMovies(apiData);
    }

  }, [isLoading, apiData, serverError])

  
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie/:imdbId" element={<MoviePage/>}/>
         <Route path="/seats/:imdbId" element={<SeatPage/>}/>
      </Routes>
    </BrowserRouter>
 
    </>
  )
}

export default App
