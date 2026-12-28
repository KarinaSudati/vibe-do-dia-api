import { useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import useSignoStore from "../store/useSignoStore";
import PerguntaSigno from "./PerguntaSigno";
import ClassificarDia from "./ClassificarDia";
import ResumirTexto from "./ResumirTexto";
import OrganizarTarefas from "./OrganizarTarefas";

const CORES_ELEMENTO = {
  fogo: "#ff7043",
  terra: "#66bb6a",
  ar: "#ffd54f",
  água: "#4fc3f7",
};

export default function SignoModal() {
  const { signoSelecionado, limparSignoSelecionado } = useSignoStore();
  const [aba, setAba] = useState(0);

  if (!signoSelecionado) return null;

  const previsao = signoSelecionado.previsao || signoSelecionado.previsão || "";
  const corDestaque = CORES_ELEMENTO[signoSelecionado.elemento] || "#9575cd";

  const fechar = () => {
    setAba(0); // o próximo signo abre sempre na aba "Previsão"
    limparSignoSelecionado();
  };

  // Deixa os campos e botões das abas legíveis no fundo escuro do modal
  const estiloAbas = {
    width: "100%",
    mt: 2,
    "& .MuiOutlinedInput-root": {
      color: "#fff",
      "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
      "&:hover fieldset": { borderColor: "rgba(255,255,255,0.5)" },
      "&.Mui-focused fieldset": { borderColor: corDestaque },
    },
    "& .MuiInputBase-input::placeholder": {
      color: "rgba(255,255,255,0.6)",
      opacity: 1,
    },
    "& .MuiFormHelperText-root": { color: "rgba(255,255,255,0.6)" },
    "& .MuiTypography-subtitle1": { color: "#fff" },
    "& .MuiButton-contained": {
      bgcolor: corDestaque,
      color: "#1b1d2b",
      fontWeight: "bold",
      "&:hover": { bgcolor: corDestaque, filter: "brightness(0.9)" },
      "&.Mui-disabled": {
        bgcolor: "rgba(255,255,255,0.12)",
        color: "rgba(255,255,255,0.3)",
      },
    },
  };

  return (
    <Dialog
      open={signoSelecionado !== null}
      onClose={fechar}
      fullWidth
      maxWidth="xs"
      PaperProps={{
        sx: {
          bgcolor: "#1b1d2b",
          color: "#fff",
          borderRadius: 4,
          boxShadow: `0 0 35px ${corDestaque}66, 0 0 60px ${corDestaque}22`,
          border: `1px solid ${corDestaque}55`,
          p: 1,
        },
      }}
    >
      <DialogTitle
        sx={{
          textAlign: "center",
          fontWeight: "bold",
          fontSize: "1.5rem",
          color: corDestaque,
        }}
      >
        {signoSelecionado.nome}
      </DialogTitle>

      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: 1,
          color: "rgba(255, 255, 255, 0.8)",
        }}
      >
        <Avatar
          sx={{
            width: 72,
            height: 72,
            bgcolor: `${corDestaque}22`,
            border: `2px solid ${corDestaque}`,
            boxShadow: `0 0 20px ${corDestaque}88`,
            mb: 2,
            fontSize: "2.2rem",
            animation: "flutuar 3s ease-in-out infinite",
            "@keyframes flutuar": {
              "0%, 100%": { transform: "translateY(0px)" },
              "50%": { transform: "translateY(-10px)" },
            },
          }}
        >
          {signoSelecionado.icone}
        </Avatar>

        <Typography
          variant="subtitle2"
          sx={{ color: "rgba(255, 255, 255, 0.7)" }}
          gutterBottom
        >
          {signoSelecionado.data}
        </Typography>

        <Tabs
          value={aba}
          onChange={(_, novaAba) => setAba(novaAba)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{
            width: "100%",
            mt: 1,
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            "& .MuiTabs-indicator": { bgcolor: corDestaque },
            "& .MuiTab-root": {
              color: "rgba(255,255,255,0.6)",
              textTransform: "none",
            },
            "& .MuiTab-root.Mui-selected": { color: corDestaque },
            "& .MuiTabs-scrollButtons": { color: "rgba(255,255,255,0.6)" },
          }}
        >
          <Tab label="Previsão" />
          <Tab label="Meu dia" />
          <Tab label="Resumir" />
          <Tab label="Organizar" />
        </Tabs>

        {/* Aba 0: Previsão */}
        <Box role="tabpanel" hidden={aba !== 0} sx={estiloAbas}>
          <Typography
            variant="body1"
            sx={{
              width: "100%",
              textAlign: "center",
              lineHeight: 1.7,
              color: "#1b1d2b",
              bgcolor: "rgba(255, 255, 255, 0.95)",
              border: `1px solid ${corDestaque}88`,
              borderRadius: 2,
              px: 2.5,
              py: 2,
              boxShadow: `0 4px 16px ${corDestaque}22`,
            }}
          >
            {previsao || "A vibe do dia está se revelando..."}
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <Typography
              variant="body2"
              sx={{
                px: 2,
                py: 0.5,
                borderRadius: 10,
                bgcolor: `${corDestaque}22`,
                color: corDestaque,
                fontWeight: 500,
              }}
            >
              Humor do dia: {signoSelecionado.humor}
            </Typography>
          </Box>

          <PerguntaSigno key={signoSelecionado.id} signo={signoSelecionado} />
        </Box>

        {/* Aba 1: Meu dia */}
        <Box role="tabpanel" hidden={aba !== 1} sx={estiloAbas}>
          <ClassificarDia key={signoSelecionado.id} signo={signoSelecionado} />
          {/* Aba 2: Resumo */}
          <Box role="tabpanel" hidden={aba !== 2} sx={estiloAbas}>
            <ResumirTexto key={signoSelecionado.id} signo={signoSelecionado} />
          </Box>

          {/* Aba 3: Tarefas */}
          <Box role="tabpanel" hidden={aba !== 3} sx={estiloAbas}>
            <OrganizarTarefas
              key={signoSelecionado.id}
              signo={signoSelecionado}
            />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
        <Button
          onClick={fechar}
          sx={{ color: corDestaque, fontWeight: "bold" }}
        >
          Fechar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
