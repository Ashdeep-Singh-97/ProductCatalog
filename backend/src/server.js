import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./db/db.js";
import routes from "./routes/index.route.js";

dotenv.config();

const app = express();

const corsOptions = {
    origin: process.env.ORIGIN,
    credentials: true,
    headers: ["Content-Type", "Authorization"]
}

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

app.use("/api", routes);

app.get('/', (req, res) => {
  res.send('Hello World');
});

const PORT = process.env.PORT || 3000;

async function server() {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

server();