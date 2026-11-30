"use client";

import Sala from "@/components/datacenter/Sala";
import Monitor from "@/components/datacenter/Monitor";
import Servidor from "@/components/datacenter/Servidor";
import Escavadeira from "@/components/escavadeira/Escavadeira";
import Operador from "@/components/operador/Operador";
import { resolverBraco } from "@/obra/cinematica";
import { noPalete, noRack, PALCO, TOTAL_SERVIDORES } from "@/obra/medidas";
import { estadoDaObra } from "@/obra/roteiro";
import styles from "./CenaObra.module.css";
import { useRelogio } from "./useRelogio";

const INDICES = Array.from({ length: TOTAL_SERVIDORES }, (_, i) => i);

// Quanto a articulação girou em um instante curto vira inclinação da alavanca.
const alavanca = (agora: number, antes: number) => Math.max(-1, Math.min(1, (agora - antes) / 6));

export default function CenaObra() {
  // Começa com o primeiro servidor a caminho do rack.
  const tempo = useRelogio(3.6);
  const { punho, carga, retirados, instalados, online } = estadoDaObra(tempo);
  const agora = resolverBraco(punho);
  const antes = resolverBraco(estadoDaObra(tempo - 0.12).punho);

  return (
    <svg className={styles.cena} viewBox={`0 0 ${PALCO.largura} ${PALCO.altura}`} preserveAspectRatio="xMidYMax meet">
      <Sala />
      <Monitor instalados={instalados} online={online} />

      {INDICES.slice(0, instalados).map((i) => (
        <Servidor key={i} punho={noRack(i)} ligado />
      ))}
      {/* A pilha é desenhada de baixo para cima. */}
      {INDICES.slice(retirados).reverse().map((i) => (
        <Servidor key={i} punho={noPalete(i)} />
      ))}

      <Escavadeira punho={punho} carga={carga !== null && <Servidor punho={punho} />}>
        <Operador
          alvo={punho}
          alavancaEsquerda={alavanca(agora.ombro, antes.ombro)}
          alavancaDireita={alavanca(agora.antebraco, antes.antebraco)}
          tempo={tempo}
        />
      </Escavadeira>
    </svg>
  );
}
