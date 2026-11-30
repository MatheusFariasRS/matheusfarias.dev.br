import { BRACO, type Ponto } from "./medidas";

const graus = (rad: number) => (rad * 180) / Math.PI;
const limitar = (v: number) => Math.min(1, Math.max(-1, v));

/**
 * Cinemática inversa de duas articulações (lei dos cossenos): dado onde o
 * punho deve estar, calcula os ângulos do braço e do antebraço. O cotovelo
 * fica sempre para cima.
 */
export function resolverBraco(punho: Ponto) {
  const { base, comprimento: a, antebraco: b } = BRACO;
  const dx = punho.x - base.x;
  const dy = punho.y - base.y;
  const d = Math.min(a + b, Math.max(Math.abs(a - b), Math.hypot(dx, dy)));
  const abertura = Math.acos(limitar((a * a + d * d - b * b) / (2 * a * d)));
  const ombro = Math.atan2(dy, dx) - abertura;
  const cotovelo = {
    x: base.x + a * Math.cos(ombro),
    y: base.y + a * Math.sin(ombro),
  };
  const antebraco = Math.atan2(punho.y - cotovelo.y, punho.x - cotovelo.x);
  return { ombro: graus(ombro), antebraco: graus(antebraco), cotovelo };
}
