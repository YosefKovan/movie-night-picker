import { create } from 'zustand'


const useStore = create((set, get)=>({
    movies : [],
    setMovies : (data)=> set({movies : data})
}))

export default useStore;