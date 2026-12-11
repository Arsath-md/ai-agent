import express from "express"
import "dotenv/config"
import router from "./router/router.js";
import cors from "cors"

const app = express();
app.use(express.json());
app.use(cors())
app.use("/",router)
const PORT = process.env.PORT||3000;
app.listen(PORT,"0.0.0.0",()=>{
    console.log(`server is running on the Port ${PORT}`);
    
})