import express from 'express';
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import dns from "node:dns";
import path from "path";
import { fileURLToPath } from "url";
import postRoutes from "./routes/posts.routes.js";
import userRoutes from "./routes/user.routes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("uploads"));
app.use(postRoutes);
app.use(userRoutes);



dns.setServers(["8.8.8.8", "1.1.1.1"]);

const start = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI,{
            ssl: true,
            tls: true,
        });
        
    app.listen(9090,() =>{
        console.log("Server is listing on port 9090");
    });
    }catch(error){
        console.log("MongoDB connection failed.", error.message);
        process.exit(1);
    }
};
start();
