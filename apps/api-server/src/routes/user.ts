import { Router } from "express";
import jwt from "jsonwebtoken";
import {UserSignupSchema} from "@repo/types/types"

const UserRouter = Router();

UserRouter.post("/signup", async(req, res) => {
    console.log("hitted user signup endpoint");
    const parsedData = UserSignupSchema.safeParse(req.body);
    if(!parsedData){
        return res.json({msg: "Invalid inputs, check email and password"});
    }
    //to make data persistent database call here to load the user into database.

});
 
UserRouter.post("/signin", async(req, res)=> {
    console.log("hitted the signin endpoint");
    res.json({
        msg: "hitted user signin endpoint"
    })
});

UserRouter.get("/balance", async(req,res)=> {
    console.log("hitted balance endpoint");
    res.json({
        msg: "hitted balance endpoitnt"
    })
});

export {UserRouter};