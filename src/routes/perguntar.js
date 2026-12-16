// src/routes/perguntar.js
import { Router } from "express";
import { listaSignos } from "../data/signos.js";
import { promptPerguntar } from "../prompts/perguntar.js";
import { gerarJson } from "../services/gemini.js";

const router = Router();

router.post("/perguntar", async (req, res) => {
  const { signo, pergunta } = req.body ?? {};

  const normalizar = (t) =>
    String(t)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  const dados = listaSignos.find(
    (s) => normalizar(s.nome) === normalizar(signo),
  );

  if (!dados) return res.status(404).json({ erro: "Signo não encontrado." });
  if (typeof pergunta !== "string" || !pergunta.trim() || pergunta.length > 300)
    return res
      .status(400)
      .json({ erro: "Pergunta inválida (1 a 300 caracteres)." });

  try {
    const resultado = await gerarJson(promptPerguntar(dados, pergunta.trim()));
    if (typeof resultado.resposta !== "string")
      return res
        .status(502)
        .json({ erro: "Resposta da IA em formato inesperado." });
    res.json(resultado);
  } catch (err) {
    console.error("Erro Gemini:", err.message);
    res.status(502).json({ erro: "Falha ao consultar a IA." });
  }
});

export default router;
