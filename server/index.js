import express from 'express';
import cors from 'cors'
import connectDB from './config/database.js';
import empRouter from './Routes/router.js'
import { fileURLToPath } from "url";
import path from 'path';
const app = express();


app.use(cors("*"))
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


 await connectDB();

 app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));
 app.use('/emp',empRouter)


app.listen(2000,()=>{
    console.log('2000 port connected')
})