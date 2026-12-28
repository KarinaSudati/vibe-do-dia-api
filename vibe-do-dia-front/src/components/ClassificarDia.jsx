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
import { classificarDia } from "../services/api";
import { useAcaoIA } from "../hooks/useAcaoIA";

const COR_HUMOR = { positivo: "success", neutro: "default", negativo: "error" };

export default function ClassificarDia({ signo }) {
  const [texto, setTexto] = useState("");
  const { dados, carregando, erro, executar } = useAcaoIA(classificarDia);

  const enviar = () => texto.trim() && executar(signo.nome, texto.trim());

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle1" gutterBottom>
        Como foi seu dia?
      </Typography>

      <TextField
        fullWidth
        multiline
        minRows={3}
        placeholder="Conte em poucas palavras como foi o seu dia..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        helperText={`${texto.length}/500`}
        slotProps={{ htmlInput: { maxLength: 500 } }}
      />

      <Button
        onClick={enviar}
        disabled={carregando || !texto.trim()}
        sx={{ mt: 1 }}
        variant="contained"
      >
        {carregando ? (
          <CircularProgress size={20} />
        ) : (
          <span>Analisar meu dia</span>
        )}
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
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{ flexWrap: "wrap", mb: 1 }}
          >
            <Chip label={`Tema: ${dados.categoria}`} />
            <Chip
              label={`Humor: ${dados.humor}`}
              color={COR_HUMOR[dados.humor]}
            />
            <Chip
              label={`Intensidade: ${dados.intensidade}`}
              variant="outlined"
            />
          </Stack>
          <Typography variant="body2" sx={{ mb: 1 }}>
            {dados.resumo}
          </Typography>
          <Alert severity="info" icon={false}>
            {dados.dica_do_signo}
          </Alert>
        </Box>
      )}
    </Box>
  );
}
