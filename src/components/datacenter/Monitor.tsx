import { TOTAL_SERVIDORES } from "@/obra/medidas";
import styles from "./DataCenter.module.css";

/** Painel de parede com o andamento da instalação. */
export default function Monitor({ instalados, online }: { instalados: number; online: boolean }) {
  const progresso = instalados / TOTAL_SERVIDORES;
  return (
    <g>
      <rect x={495} y={96} width={230} height={88} rx={4} fill="#05080d" stroke="#4a5064" strokeWidth={6} />
      <text x={510} y={122} className={styles.terminal}>$ deploy --rack 01</text>
      <text x={510} y={145} className={styles.terminal}>
        {online ? "✓ RACK ONLINE" : `instalando... ${instalados}/${TOTAL_SERVIDORES}`}
      </text>
      <rect x={510} y={158} width={200} height={12} fill="#143524" />
      <rect x={510} y={158} width={200 * progresso} height={12} fill="#39ff9c" />
    </g>
  );
}
