import express from "express";
import cors from "cors";
import perguntar from "./routes/perguntar.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", perguntar);
export default app;
