const BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function post(caminho, corpo) {
  const resp = await fetch(`${BASE_URL}/${caminho}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
  });
  const dados = await resp.json().catch(() => null);
  if (!resp.ok || !dados) {
    throw new Error(dados?.erro ?? "Não foi possível obter a resposta agora.");
  }
  return dados;
}

export const perguntarAoSigno = (signo, pergunta) =>
  post("perguntar", { signo, pergunta });
export const classificarDia = (signo, texto) =>
  post("classificar", { signo, texto });
export const resumirTexto = (signo, texto) => post("resumir", { signo, texto });
export const organizarTarefas = (signo, tarefas) =>
  post("organizar", { signo, tarefas });
