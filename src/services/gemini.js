import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const ERROS_TEMPORARIOS = [429, 500, 503];

async function chamarModelo(modelo, prompt) {
  const resp = await ai.models.generateContent({
    model: modelo,
    contents: prompt,
    config: { responseMimeType: "application/json" },
  });
  return JSON.parse(resp.text);
}

export async function gerarJson(prompt, tentativas = 2) {
  const modelos = [
    process.env.GEMINI_MODEL,
    process.env.GEMINI_FALLBACK_MODEL,
  ].filter(Boolean);

  let ultimoErro;
  for (const modelo of modelos) {
    for (let i = 1; i <= tentativas; i++) {
      try {
        return await chamarModelo(modelo, prompt);
      } catch (err) {
        ultimoErro = err;
        if (!ERROS_TEMPORARIOS.includes(err.status)) throw err; // erro de config: não adianta repetir
        console.warn(`${modelo} indisponível (tentativa ${i}/${tentativas})`);
        await esperar(1000 * i);
      }
    }
    console.warn(`Trocando de ${modelo} para o próximo modelo...`);
  }
  throw ultimoErro;
}
