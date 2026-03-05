import {readJsonFile, writeJsonFile} from "../utils/json.js"
import HttpError from "../errors/httpError.js";

export async function getAllSeats(){

    const data = await readJsonFile("./data/seats.json");

    return data;

}

export async function getSeatsById(seatId){
    
    const data = await getAllSeats();

    const seats = data[seatId];

    if(!seats){
        throw new HttpError("Seat not found", 404);
    }

    return seats
}