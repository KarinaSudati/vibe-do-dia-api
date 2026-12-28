import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { organizarTarefas } from "../services/api";
import { useAcaoIA } from "../hooks/useAcaoIA";

const MAX_TAREFAS = 10;
const COR_PRIORIDADE = { alta: "error", media: "warning", baixa: "success" };
const NOME_PERIODO = { manha: "Manhã", tarde: "Tarde", noite: "Noite" };

export default function OrganizarTarefas({ signo }) {
  const [tarefas, setTarefas] = useState(["", ""]);
  const { dados, carregando, erro, executar } = useAcaoIA(organizarTarefas);

  const preenchidas = tarefas.map((t) => t.trim()).filter(Boolean);
  const enviar = () =>
    preenchidas.length > 0 && executar(signo.nome, preenchidas);

  const alterar = (indice, valor) =>
    setTarefas((atual) => atual.map((t, i) => (i === indice ? valor : t)));
  const adicionar = () => setTarefas((atual) => [...atual, ""]);
  const remover = (indice) =>
    setTarefas((atual) => atual.filter((_, i) => i !== indice));

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle1" gutterBottom>
        Organize seu dia
      </Typography>

      <Stack spacing={1}>
        {tarefas.map((tarefa, i) => (
          <Stack direction="row" spacing={1} key={i}>
            <TextField
              fullWidth
              size="small"
              placeholder={`Tarefa ${i + 1}`}
              value={tarefa}
              onChange={(e) => alterar(i, e.target.value)}
              slotProps={{ htmlInput: { maxLength: 100 } }}
            />
            {tarefas.length > 1 && (
              <Button
                onClick={() => remover(i)}
                aria-label={`Remover tarefa ${i + 1}`}
                sx={{ minWidth: 40, color: "rgba(255,255,255,0.7)" }}
              >
                <span>✕</span>
              </Button>
            )}
          </Stack>
        ))}
      </Stack>

      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
        <Button
          onClick={adicionar}
          disabled={tarefas.length >= MAX_TAREFAS}
          variant="outlined"
          sx={{ color: "inherit", borderColor: "rgba(255,255,255,0.4)" }}
        >
          <span>+ Tarefa</span>
        </Button>
        <Button
          onClick={enviar}
          disabled={carregando || preenchidas.length === 0}
          variant="contained"
        >
          {carregando ? <CircularProgress size={20} /> : <span>Organizar</span>}
        </Button>
      </Stack>

      {carregando && (
        <Typography variant="caption" sx={{ display: "block", mt: 1 }}>
          Consultando os astros... a primeira vez pode demorar um pouco.
        </Typography>
      )}

      {erro && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {erro}
        </Alert>
      )}

      {dados && (
        <Box component="ol" sx={{ m: 0, mt: 2, pl: 3 }}>
          {dados.tarefas.map((t, i) => (
            <Box component="li" key={i} sx={{ mb: 1.5 }}>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {t.tarefa}
              </Typography>
              <Stack direction="row" spacing={1} sx={{ my: 0.5 }}>
                <Chip
                  size="small"
                  label={`Prioridade: ${t.prioridade}`}
                  color={COR_PRIORIDADE[t.prioridade]}
                />
                <Chip
                  size="small"
                  label={NOME_PERIODO[t.periodo]}
                  variant="outlined"
                  sx={{ color: "inherit" }}
                />
              </Stack>
              <Typography variant="body2">{t.justificativa}</Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
