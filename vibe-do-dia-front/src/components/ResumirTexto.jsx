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
import { resumirTexto } from "../services/api";
import { useAcaoIA } from "../hooks/useAcaoIA";

const MIN = 100;
const MAX = 3000;

export default function ResumirTexto({ signo }) {
  const [texto, setTexto] = useState("");
  const { dados, carregando, erro, executar } = useAcaoIA(resumirTexto);

  const valido = texto.trim().length >= MIN;
  const enviar = () => valido && executar(signo.nome, texto.trim());

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle1" gutterBottom>
        Resumo da sua semana
      </Typography>

      <TextField
        fullWidth
        multiline
        minRows={5}
        maxRows={10}
        placeholder="Cole aqui a leitura da semana, um relato ou qualquer texto longo..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        helperText={`${texto.trim().length}/${MAX} (mínimo ${MIN} caracteres)`}
        slotProps={{ htmlInput: { maxLength: MAX } }}
      />

      <Button
        onClick={enviar}
        disabled={carregando || !valido}
        sx={{ mt: 1 }}
        variant="contained"
      >
        {carregando ? <CircularProgress size={20} /> : <span>Resumir</span>}
      </Button>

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
        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
            Pontos principais
          </Typography>
          <Box component="ol" sx={{ m: 0, pl: 3, mb: 2 }}>
            {dados.pontos_principais.map((ponto, i) => (
              <Typography
                component="li"
                variant="body2"
                key={i}
                sx={{ mb: 0.5 }}
              >
                {ponto}
              </Typography>
            ))}
          </Box>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{ flexWrap: "wrap", mb: 2 }}
          >
            {dados.palavras_chave.map((palavra, i) => (
              <Chip
                key={i}
                label={palavra}
                variant="outlined"
                size="small"
                sx={{ color: "inherit" }}
              />
            ))}
          </Stack>

          <Alert severity="info" icon={false}>
            {dados.vibe_em_uma_frase}
          </Alert>
        </Box>
      )}
    </Box>
  );
}
