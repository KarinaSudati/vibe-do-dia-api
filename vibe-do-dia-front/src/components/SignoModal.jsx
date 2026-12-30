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
    setAba(0);
    limparSignoSelecionado();
  };

  // Cores dos campos e botões das abas, para o fundo escuro do modal
  const estiloAbas = {
    width: "100%",
    mt: 1.5,
    "& .MuiOutlinedInput-root": {
      color: "#fff",
      "& fieldset": { borderColor: "rgba(255,255,255,0.35)" },
      "&:hover fieldset": { borderColor: "rgba(255,255,255,0.6)" },
      "&.Mui-focused fieldset": { borderColor: corDestaque },
    },
    "& .MuiInputBase-input::placeholder": {
      color: "rgba(255,255,255,0.6)",
      opacity: 1,
    },
    // evita o fundo azul-claro do preenchimento automático do Chrome
    "& input:-webkit-autofill, & textarea:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 100px #1b1d2b inset",
      WebkitTextFillColor: "#fff",
      caretColor: "#fff",
    },
    "& .MuiFormHelperText-root": { color: "rgba(255,255,255,0.6)" },
    "& .MuiTypography-subtitle1": { color: "#fff", fontSize: "0.95rem" },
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
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#1b1d2b",
            color: "#fff",
            borderRadius: 4,
            boxShadow: `0 0 35px ${corDestaque}66, 0 0 60px ${corDestaque}22`,
            border: `1px solid ${corDestaque}55`,
            m: 2,
          },
        },
      }}
    >
      {/* Cabeçalho compacto: ícone + nome + data na mesma linha */}
      <DialogTitle
        component="div"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1.5,
          pt: 2,
          pb: 0.5,
        }}
      >
        <Avatar
          sx={{
            width: 44,
            height: 44,
            bgcolor: `${corDestaque}22`,
            border: `2px solid ${corDestaque}`,
            boxShadow: `0 0 14px ${corDestaque}88`,
            fontSize: "1.5rem",
            animation: "flutuar 3s ease-in-out infinite",
            "@keyframes flutuar": {
              "0%, 100%": { transform: "translateY(0px)" },
              "50%": { transform: "translateY(-3px)" },
            },
          }}
        >
          {signoSelecionado.icone}
        </Avatar>

        <Box sx={{ textAlign: "left" }}>
          <Typography
            component="h2"
            sx={{
              fontWeight: "bold",
              fontSize: "1.3rem",
              lineHeight: 1.2,
              color: corDestaque,
            }}
          >
            {signoSelecionado.nome}
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: "rgba(255, 255, 255, 0.7)" }}
          >
            {signoSelecionado.data}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: 1,
          px: 2,
          pb: 1,
          overflowX: "hidden",
          color: "rgba(255, 255, 255, 0.8)",
        }}
      >
        <Tabs
          value={aba}
          onChange={(_, novaAba) => setAba(novaAba)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{
            width: "100%",
            minHeight: 40,
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            "& .MuiTabs-indicator": { bgcolor: corDestaque },
            "& .MuiTab-root": {
              color: "rgba(255,255,255,0.6)",
              textTransform: "none",
              minHeight: 40,
              py: 0,
            },
            "& .MuiTab-root.Mui-selected": { color: corDestaque },
            "& .MuiTabs-scrollButtons": { color: "rgba(255,255,255,0.6)" },
          }}
        >
          <Tab label="Previsão" />
          <Tab label="Meu dia" />
          <Tab label="Resumo" />
          <Tab label="Tarefas" />
        </Tabs>

        {/* Aba 0: Previsão */}
        <Box role="tabpanel" hidden={aba !== 0} sx={estiloAbas}>
          <Typography
            variant="body2"
            sx={{
              width: "100%",
              boxSizing: "border-box",
              textAlign: "center",
              fontSize: "0.95rem",
              lineHeight: 1.5,
              color: "#1b1d2b",
              bgcolor: "rgba(255, 255, 255, 0.95)",
              border: `1px solid ${corDestaque}88`,
              borderRadius: 2,
              px: 2,
              py: 1.25,
              boxShadow: `0 4px 16px ${corDestaque}22`,
            }}
          >
            {previsao || "A vibe do dia está se revelando..."}
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 1.5 }}>
            <Typography
              variant="body2"
              sx={{
                px: 2,
                py: 0.25,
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
        </Box>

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
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center", pt: 0, pb: 1.5 }}>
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
