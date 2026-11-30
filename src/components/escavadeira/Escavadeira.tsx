import type { ReactNode } from "react";
import { resolverBraco } from "@/obra/cinematica";
import { BRACO, type Ponto } from "@/obra/medidas";
import styles from "./Escavadeira.module.css";

const ARTE = "/assets/escavadeira";

function Camada({ arte, x, y, w, h }: { arte: string; x: number; y: number; w: number; h: number }) {
  return <image href={`${ARTE}/${arte}`} x={x} y={y} width={w} height={h} />;
}

type Props = {
  punho: Ponto;
  /** Quem vai na cabine. */
  children: ReactNode;
  /** O que está sobre o garfo. */
  carga?: ReactNode;
};

export default function Escavadeira({ punho, children, carga }: Props) {
  const { ombro, antebraco, cotovelo } = resolverBraco(punho);
  const { base } = BRACO;

  return (
    <g>
      {/* A ordem define a sobreposição: o que vem depois fica na frente. */}
      <g className={styles.motor}>
        <Camada arte="cabine-fundo.svg" x={270} y={196} w={170} h={166} />
        {children}
        <Camada arte="painel.svg" x={270} y={348} w={170} h={24} />
        <Camada arte="carroceria.svg" x={214} y={360} w={260} h={70} />
        <Camada arte="cabine-frente.svg" x={270} y={196} w={170} h={166} />
        <circle className={styles.giroflex} cx={338} cy={192} r={8} />
      </g>

      <Camada arte="esteira.svg" x={208} y={422} w={270} h={60} />
      {[222, 323, 424].map((x) => (
        <Camada key={x} arte="roda.svg" x={x} y={432} w={40} h={40} />
      ))}

      <g transform={`translate(${base.x} ${base.y}) rotate(${ombro})`}>
        <Camada arte="braco.svg" x={-15} y={-18} w={180} h={36} />
      </g>
      <g transform={`translate(${cotovelo.x} ${cotovelo.y}) rotate(${antebraco})`}>
        <Camada arte="antebraco.svg" x={-15} y={-14} w={160} h={28} />
      </g>
      {carga}
      {/* O garfo se mantém nivelado, qualquer que seja o ângulo do braço. */}
      <Camada arte="garfo.svg" x={punho.x - 10} y={punho.y - 12} w={100} h={40} />
    </g>
  );
}
