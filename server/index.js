import express from "express"
import "dotenv/config"
import router from "./router/router.js";
import cors from "cors"

const app = express();
app.use(express.json());
app.use(cors())
app.use("/",router)

app.listen(process.env.PORT,()=>{
    console.log(`server is running on the Port ${process.env.PORT}`);
    
})