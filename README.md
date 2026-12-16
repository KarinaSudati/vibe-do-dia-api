# Vibe do Dia API

> Projeto em construção

API REST em Node.js e Express para responder perguntas sobre signos utilizando a API do Google Gemini (`@google/genai`).

## Tecnologias

- Node.js (ESM)
- Express 5
- `@google/genai`
- `dotenv` e `cors`

## Configuração

1. Instale as dependências:

```bash
npm install
```

2. Crie um arquivo `.env` com base no `.env.example`:

```env
GEMINI_API_KEY=sua_chave_aqui
GEMINI_MODEL=modelo_principal
GEMINI_FALLBACK_MODEL=modelo_reserva
PORT=3000
```

3. Inicie o servidor em modo de desenvolvimento:

```bash
npm run dev
```

## Endpoint

### `POST /api/perguntar`

Recebe um signo e uma pergunta no corpo da requisição:

```json
{
  "signo": "Áries",
  "pergunta": "Como está meu humor hoje?"
}
```
