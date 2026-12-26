import { Router } from "express";
import { buscarSigno } from "../utils/buscarSigno.js";
import { promptOrganizar } from "../prompts/organizar.js";
import { gerarJson } from "../services/gemini.js";

const PRIORIDADES = ["alta", "media", "baixa"];
const PERIODOS = ["manha", "tarde", "noite"];

const router = Router();

router.post("/organizar", async (req, res) => {
  const { signo, tarefas } = req.body ?? {};
  const dados = buscarSigno(signo);

  if (!dados) return res.status(404).json({ erro: "Signo não encontrado." });

  const entradaValida =
    Array.isArray(tarefas) &&
    tarefas.length >= 1 &&
    tarefas.length <= 10 &&
    tarefas.every((t) => typeof t === "string" && t.trim() && t.length <= 100);

  if (!entradaValida)
    return res
      .status(400)
      .json({ erro: "Envie de 1 a 10 tarefas, de até 100 caracteres cada." });

  const lista = tarefas.map((t) => t.trim());

  try {
    const r = await gerarJson(promptOrganizar(dados, lista));

    const valido =
      Array.isArray(r.tarefas) &&
      r.tarefas.length === lista.length &&
      r.tarefas.every(
        (t) =>
          typeof t.tarefa === "string" &&
          PRIORIDADES.includes(t.prioridade) &&
          PERIODOS.includes(t.periodo) &&
          typeof t.justificativa === "string",
      );

    if (!valido)
      return res
        .status(502)
        .json({ erro: "Resposta da IA em formato inesperado." });

    res.json({ signo: dados.nome, tarefas: r.tarefas });
  } catch (err) {
    console.error("Erro Gemini:", err.message);
    res.status(502).json({ erro: "Falha ao consultar a IA." });
  }
});

export default router;
