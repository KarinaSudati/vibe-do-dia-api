import { useState } from "react";

export function useAcaoIA(acao) {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function executar(...args) {
    setCarregando(true);
    setErro("");
    setDados(null);
    try {
      setDados(await acao(...args));
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  return { dados, carregando, erro, executar };
}
