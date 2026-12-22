const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL;

export async function perguntarAoSigno(signo, pergunta) {
  const resp = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ signo, pergunta }),
  });

  const dados = await resp.json().catch(() => null);

  if (!resp.ok || !dados) {
    throw new Error(dados?.erro ?? "Não foi possível obter a resposta agora.");
  }
  return dados;
}
