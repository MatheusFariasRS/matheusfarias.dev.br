import { SERVIDOR, type Ponto } from "@/obra/medidas";
import styles from "./DataCenter.module.css";

/** Servidor posicionado em relação ao punho que o carrega. */
export default function Servidor({ punho, ligado = false }: { punho: Ponto; ligado?: boolean }) {
  const x = punho.x + SERVIDOR.folga;
  const y = punho.y - SERVIDOR.altura + 9;
  return (
    <g>
      <image href="/assets/datacenter/servidor.svg" x={x} y={y} width={SERVIDOR.largura} height={SERVIDOR.altura} />
      {ligado && (
        <>
          <rect className={styles.led} x={x + 54} y={y + 16} width={5} height={4} />
          <rect className={styles.ledAzul} x={x + 63} y={y + 16} width={5} height={4} />
        </>
      )}
    </g>
  );
}
