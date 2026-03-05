import express from "express";
import * as moviesService from "../services/movies.services.js";
import HttpError from "../errors/httpError.js";

const router = express.Router();

router.get("/", async (req, res, next)=>{

    try{    
        const data = await moviesService.getMovies();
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

        const data = await moviesService.getMovieById(id);
        return res.status(200).json({movie : data});
    }catch(error){
        next(error)
    }
})

export default router;