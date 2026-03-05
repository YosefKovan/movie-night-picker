import {readJsonFile, writeJsonFile} from "../utils/json.js"
import HttpError from "../errors/httpError.js";

export async function getMovies(){

    const data = await readJsonFile("./data/data.json");

    return data;
}

export async function getMovieById(imdbID){

    const data = await getMovies();

    const movie = data.find((item)=>item.imdbID === imdbID);

    if(!movie){
        throw new HttpError("movie not found", 404);
    }

    return movie;
}