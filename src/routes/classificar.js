import { Router } from "express";
import { buscarSigno } from "../utils/buscarSigno.js";
import { promptClassificar } from "../prompts/classificar.js";
import { gerarJson } from "../services/gemini.js";

const CATEGORIAS = [
  "amor",
  "trabalho",
  "dinheiro",
  "saude",
  "familia",
  "amizade",
  "outro",
];
const HUMORES = ["positivo", "neutro", "negativo"];
const INTENSIDADES = ["baixa", "media", "alta"];

const router = Router();

router.post("/classificar", async (req, res) => {
  const { signo, texto } = req.body ?? {};
  const dados = buscarSigno(signo);

  if (!dados) return res.status(404).json({ erro: "Signo não encontrado." });
  if (typeof texto !== "string" || !texto.trim() || texto.length > 500)
    return res
      .status(400)
      .json({ erro: "Texto inválido (1 a 500 caracteres)." });

  try {
    const r = await gerarJson(promptClassificar(dados, texto.trim()));

    const valido =
      CATEGORIAS.includes(r.categoria) &&
      HUMORES.includes(r.humor) &&
      INTENSIDADES.includes(r.intensidade) &&
      typeof r.resumo === "string" &&
      typeof r.dica_do_signo === "string";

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
