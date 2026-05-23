import express from "express";
import cors from "cors";
import { UserRouter } from "./routes/user";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/v1/user", UserRouter);

app.listen(3000, ()=> {
    console.log("api server is running on port 3000");
})