// Roteiro da obra: uma função pura do tempo. Para o mesmo instante, devolve
// sempre a mesma cena. Não depende de React nem do relógio do navegador.

import { noPalete, noRack, TOTAL_SERVIDORES, type Ponto } from "./medidas";

type Passo = {
  duracao: number; // segundos
  destino: Ponto; // onde o punho termina
  carga: number | null; // servidor que está no garfo
  retirados: number; // quantos já saíram do palete
  instalados: number; // quantos já estão no rack
};

const DESCANSO: Ponto = { x: 590, y: 300 };

function montarPassos(): Passo[] {
  const passos: Passo[] = [];
  for (let i = 0; i < TOTAL_SERVIDORES; i++) {
    const pegar = noPalete(i);
    const por = noRack(i);
    const vazio = { carga: null, retirados: i, instalados: i };
    const cheio = { carga: i, retirados: i + 1, instalados: i };
    const pronto = { carga: null, retirados: i + 1, instalados: i + 1 };
    passos.push(
      // recua antes do palete, depois encaixa o garfo por baixo
      { duracao: 1.1, destino: { x: pegar.x - 70, y: pegar.y + 4 }, ...vazio },
      { duracao: 0.8, destino: { x: pegar.x, y: pegar.y + 4 }, ...vazio },
      { duracao: 0.3, destino: pegar, ...vazio },
      // levanta, leva até a frente do rack e insere
      { duracao: 0.9, destino: { x: pegar.x, y: Math.min(pegar.y - 40, por.y) }, ...cheio },
      { duracao: 0.9, destino: { x: 586, y: por.y - 6 }, ...cheio },
      { duracao: 1.1, destino: { x: por.x, y: por.y - 6 }, ...cheio },
      { duracao: 0.4, destino: por, ...cheio },
      // abaixa o garfo e sai
      { duracao: 0.3, destino: { x: por.x, y: por.y + 5 }, ...pronto },
      { duracao: 0.8, destino: { x: 590, y: por.y + 5 }, ...pronto },
    );
  }
  const fim = { carga: null, retirados: TOTAL_SERVIDORES, instalados: TOTAL_SERVIDORES };
  passos.push(
    { duracao: 1, destino: DESCANSO, ...fim },
    { duracao: 4, destino: DESCANSO, ...fim }, // rack online
  );
  return passos;
}

const PASSOS = montarPassos();

export const DURACAO = PASSOS.reduce((soma, p) => soma + p.duracao, 0);

const suavizar = (t: number) => t * t * (3 - 2 * t);

export function estadoDaObra(segundos: number) {
  let resto = ((segundos % DURACAO) + DURACAO) % DURACAO;
  const online = resto >= DURACAO - 4;
  let origem = DESCANSO;
  let passo = PASSOS[0];
  for (passo of PASSOS) {
    if (resto < passo.duracao) break;
    resto -= passo.duracao;
    origem = passo.destino;
  }
  const t = suavizar(Math.min(1, resto / passo.duracao));
  const punho = {
    x: origem.x + (passo.destino.x - origem.x) * t,
    y: origem.y + (passo.destino.y - origem.y) * t,
  };
  const { carga, retirados, instalados } = passo;
  return { punho, carga, retirados, instalados, online };
}
