import { Request , Response } from "express";

const home = (req: Request, res:Response) =>{
    //res.render("home");
    res.send("Home");
}

const dogs = (req: Request, res:Response) =>{
    //res.render("dogs");
    res.send("Dogs");
}
const cats = (req: Request, res:Response) =>{
    //res.render("cats");
    res.send("Cats");
}

const fishes= (req: Request, res:Response) =>{
    //res.render("fishe");
    res.send("Fishe");
}



export {home, dogs, cats, fishes}