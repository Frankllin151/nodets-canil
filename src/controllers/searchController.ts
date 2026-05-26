import { Request , Response } from "express";

const search = (req: Request, res:Response) =>{
    //res.render("pages/search");
    res.send("Search");
}

