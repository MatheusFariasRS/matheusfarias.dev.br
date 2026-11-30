// Medidas do palco (960 x 540). O chão fica em y = 480.

export type Ponto = { x: number; y: number };

export const PALCO = { largura: 960, altura: 540, chao: 480 } as const;

export const BRACO = {
  base: { x: 462, y: 385 },
  comprimento: 150,
  antebraco: 130,
} as const;

// O servidor é desenhado a partir do punho: começa 14 à direita dele.
export const SERVIDOR = { largura: 80, altura: 28, folga: 14 } as const;

export const TOTAL_SERVIDORES = 5;

// Posição do punho para pegar o servidor i (o 0 é o do topo da pilha).
export const noPalete = (i: number): Ponto => ({ x: 546, y: 354 + i * 26 });

// Posição do punho para instalar o servidor i (o rack enche de baixo para cima).
export const noRack = (i: number): Ponto => ({ x: 686, y: 390 - i * 36 });
