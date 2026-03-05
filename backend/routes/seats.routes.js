import express from "express";
import * as seatsService from "../services/seats.services.js"
import HttpError from "../errors/httpError.js";

const router = express.Router();

router.get("/", async (req, res, next)=>{

    try{
        const data = await seatsService.getAllSeats();
        return res.status(200).json(data);
    }catch(error){
        next(error);
    }
})


router.get("/:id", async (req, res, next)=>{

    try{
        const {id} = req.params;

        if(!id){
            throw new HttpError("must provide a id", 401);
        }

        const data = await seatsService.getSeatsById(id);
        return res.status(200).json({seats : data});
    }catch(error){
        next(error);
    }
})

export default router;