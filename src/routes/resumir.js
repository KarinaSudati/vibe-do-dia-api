import { Router } from "express";
import { buscarSigno } from "../utils/buscarSigno.js";
import { promptResumir } from "../prompts/resumir.js";
import { gerarJson } from "../services/gemini.js";

const router = Router();

const listaDe3Textos = (v) =>
  Array.isArray(v) &&
  v.length === 3 &&
  v.every((i) => typeof i === "string" && i.trim());

router.post("/resumir", async (req, res) => {
  const { signo, texto } = req.body ?? {};
  const dados = buscarSigno(signo);

  if (!dados) return res.status(404).json({ erro: "Signo não encontrado." });
  if (
    typeof texto !== "string" ||
    texto.trim().length < 100 ||
    texto.length > 3000
  )
    return res
      .status(400)
      .json({ erro: "Texto inválido (de 100 a 3000 caracteres)." });

  try {
    const r = await gerarJson(promptResumir(dados, texto.trim()));

    const valido =
      listaDe3Textos(r.pontos_principais) &&
      listaDe3Textos(r.palavras_chave) &&
      typeof r.vibe_em_uma_frase === "string";

    if (!valido)
      return res
        .status(502)
        .json({ erro: "Resposta da IA em formato inesperado." });

    res.json({ signo: dados.nome, ...r });
  } catch (err) {
    console.error("Erro Gemini:", err.message);
    res.status(502).json({ erro: "Falha ao consultar a IA." });
  }
});

export default router;
