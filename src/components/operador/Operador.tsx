import type { Ponto } from "@/obra/medidas";
import styles from "./Operador.module.css";

const ARTE = "/assets/personagem";

type Props = {
  /** Para onde o operador olha: a posição do garfo. */
  alvo: Ponto;
  /** Inclinação de cada alavanca, de -1 a 1. */
  alavancaEsquerda: number;
  alavancaDireita: number;
  /** Segundos desde o início, usado na respiração e no piscar. */
  tempo: number;
};

/** Membro que vai de um ponto a outro: gira e estica a arte entre os dois. */
function Membro({ de, ate, arte, comprimento, largura, altura }: {
  de: Ponto; ate: Ponto; arte: string; comprimento: number; largura: number; altura: number;
}) {
  const angulo = (Math.atan2(ate.y - de.y, ate.x - de.x) * 180) / Math.PI;
  const escala = Math.hypot(ate.x - de.x, ate.y - de.y) / comprimento;
  return (
    <g transform={`translate(${de.x} ${de.y}) rotate(${angulo}) scale(${escala} 1)`}>
      <image href={`${ARTE}/${arte}`} x={-10} y={-altura / 2} width={largura} height={altura} />
    </g>
  );
}

function BracoComAlavanca({ ombro, cotovelo, base, inclinacao }: {
  ombro: Ponto; cotovelo: Ponto; base: Ponto; inclinacao: number;
}) {
  const rad = (inclinacao * 24 * Math.PI) / 180;
  // A mão segura o pomo da alavanca, então acompanha o movimento dela.
  const mao = { x: base.x + Math.sin(rad) * 30, y: base.y - Math.cos(rad) * 30 };
  const cotoveloMovel = { x: cotovelo.x + inclinacao * 4, y: cotovelo.y - Math.abs(inclinacao) * 3 };
  return (
    <g>
      <path d={`M${base.x} ${base.y}L${mao.x} ${mao.y}`} stroke="#0d0d12" strokeWidth={8} />
      <path d={`M${base.x} ${base.y}L${mao.x} ${mao.y}`} stroke="#9aa0ad" strokeWidth={3} />
      <Membro de={ombro} ate={cotoveloMovel} arte="braco-superior.svg" comprimento={36} largura={56} altura={26} />
      <Membro de={cotoveloMovel} ate={mao} arte="antebraco-mao.svg" comprimento={40} largura={62} altura={24} />
      <circle cx={mao.x} cy={mao.y - 10} r={6} fill="#e5484d" stroke="#0d0d12" strokeWidth={3} />
    </g>
  );
}

export default function Operador({ alvo, alavancaEsquerda, alavancaDireita, tempo }: Props) {
  const respiro = Math.sin(tempo * 2.4) * 1.2;
  // A cabeça acompanha a carga: inclina e desloca de leve na direção dela.
  const inclinacao = Math.max(-9, Math.min(11, (alvo.y - 340) * 0.11));
  const avanco = (alvo.x - 600) * 0.04;
  const piscando = tempo % 3.7 > 3.55;

  return (
    <g role="img" aria-label="Matheus operando a escavadeira">
      <g transform={`translate(${avanco * 0.4} ${respiro})`}>
        <image href={`${ARTE}/tronco.svg`} x={300} y={288} width={110} height={82} />
      </g>

      <g transform={`translate(${avanco} ${respiro * 1.4}) rotate(${inclinacao} 354 298)`}>
        <image href={`${ARTE}/cabeca.png`} x={317} y={230} width={80} height={74} className={styles.pixel} />
        {piscando && (
          <g fill="#f2ad82" stroke="#2a1620" strokeWidth={2}>
            <ellipse cx={338.5} cy={273.5} rx={5.5} ry={4} />
            <ellipse cx={360} cy={268.5} rx={6.5} ry={4} />
          </g>
        )}
      </g>

      <BracoComAlavanca
        ombro={{ x: 314, y: 314 + respiro }}
        cotovelo={{ x: 292, y: 344 }}
        base={{ x: 326, y: 362 }}
        inclinacao={alavancaEsquerda}
      />
      <BracoComAlavanca
        ombro={{ x: 397, y: 314 + respiro }}
        cotovelo={{ x: 421, y: 343 }}
        base={{ x: 386, y: 362 }}
        inclinacao={alavancaDireita}
      />
    </g>
  );
}
