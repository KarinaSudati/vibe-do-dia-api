import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";
import { perguntarAoSigno } from "../services/api";
import { useAcaoIA } from "../hooks/useAcaoIA";

export default function PerguntaSigno({ signo }) {
  const [pergunta, setPergunta] = useState("");
  const { dados, carregando, erro, executar } = useAcaoIA(perguntarAoSigno);

  const enviar = () => pergunta.trim() && executar(signo.nome, pergunta.trim());

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle1" gutterBottom>
        Pergunte ao seu signo
      </Typography>

      <TextField
        fullWidth
        size="small"
        placeholder="Ex.: Como vai ser meu dia?"
        value={pergunta}
        onChange={(e) => setPergunta(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && enviar()}
        slotProps={{ htmlInput: { maxLength: 300, autoComplete: "off" } }}
      />

      <Button
        onClick={enviar}
        disabled={carregando || !pergunta.trim()}
        sx={{ mt: 1 }}
        variant="contained"
      >
        {carregando ? <CircularProgress size={20} /> : <span>Perguntar</span>}
      </Button>

      {carregando && (
        <Typography variant="caption" sx={{ display: "block", mt: 1 }}>
          Consultando os astros... a primeira pergunta pode demorar um pouco.
        </Typography>
      )}

      {erro && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {erro}
        </Alert>
      )}

      {dados && (
        <Alert
          severity={dados.fora_do_escopo ? "info" : "success"}
          icon={false}
          sx={{ mt: 2 }}
        >
          {dados.resposta}
        </Alert>
      )}
    </Box>
  );
}
