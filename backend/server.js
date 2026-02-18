import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDb from "./config/db.js";
import todoRoutes from "./routes/todoRoutes.js"

//config env files
dotenv.config()

//server
const app = express();

//Middleware
    //to read json files from frontend
    app.use(express.json());
    //use cors policy to send files from frontend to backend
    app.use(cors());

//PORT where server runs
const PORT = process.env.PORT || 8000

//test api
app.get("/", async(req, res) => {
    res.send('Server is working');
})

//use routes
app.use("/api/todos", todoRoutes); 

//creating function to run server
    const startServer = async () => {
        await connectDb(); //first run mongodb connection then move to next

        //start the server and listen to requests here
        app.listen(PORT, () => {
        console.log('Server is running on port ' + PORT)
        })
    }
//run the server
    startServer();
