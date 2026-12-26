import express from "express";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import perguntar from "./routes/perguntar.js";
import classificar from "./routes/classificar.js";
import resumir from "./routes/resumir.js";
import organizar from "./routes/organizar.js";

const app = express();

app.set("trust proxy", 1); // o Render fica atrás de um proxy

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://vibe-do-dia-api.vercel.app", // troque pela URL real depois do deploy na Vercel
    ],
  }),
);
app.use(express.json());

app.use(
  "/api",
  rateLimit({
    windowMs: 60 * 1000, // 1 minuto
    limit: 10, // 10 requisições por IP por minuto
    message: { erro: "Muitas perguntas seguidas. Aguarde um minuto." },
  }),
);

app.use("/api", perguntar);
app.use("/api", classificar);
app.use("/api", resumir);
app.use("/api", organizar);
app.get("/", (req, res) => {
  res.json({ status: "ok", servico: "vibe-do-dia-api" });
});

export default app;
