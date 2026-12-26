import { listaSignos } from "../data/signos.js";

const normalizar = (t) =>
  String(t)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export function buscarSigno(valor) {
  return listaSignos.find((s) => normalizar(s.nome) === normalizar(valor));
}
