import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";
import { perguntarAoSigno } from "../../../src/services/perguntarApi.js";

export default function PerguntaSigno({ signo }) {
  const [pergunta, setPergunta] = useState("");
  const [resposta, setResposta] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function enviar() {
    if (!pergunta.trim()) return;
    setCarregando(true);
    setErro("");
    setResposta(null);
    try {
      const dados = await perguntarAoSigno(signo.nome, pergunta.trim());
      setResposta(dados);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <Box sx={{ mt: 3 }}>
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
        slotProps={{ htmlInput: { maxLength: 300 } }}
      />

      <Button
        onClick={enviar}
        disabled={carregando || !pergunta.trim()}
        sx={{ mt: 1 }}
        variant="contained"
      >
        {carregando ? <CircularProgress size={20} /> : "Perguntar"}
      </Button>

      {erro && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {erro}
        </Alert>
      )}
      {resposta && (
        <Alert
          severity={resposta.fora_do_escopo ? "info" : "success"}
          icon={false}
          sx={{ mt: 2 }}
        >
          {resposta.resposta}
        </Alert>
      )}
    </Box>
  );
}
