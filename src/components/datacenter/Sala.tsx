import { PALCO, TOTAL_SERVIDORES } from "@/obra/medidas";
import styles from "./DataCenter.module.css";

/** Fundo fixo da sala: parede, racks, calha de cabos, piso e objetos da obra. */
export default function Sala() {
  return (
    <g>
      {/* A sala se estende além do palco para preencher telas largas. */}
      <rect x={-960} y={-600} width={2880} height={1080} fill="#101524" />
      {[-262, -168, -74, 20, 114, 208, 794, 888, 982, 1076, 1170].map((x) => (
        <image key={x} href="/assets/datacenter/rack-parede.svg" x={x} y={236} width={86} height={220} opacity={0.75} />
      ))}

      {/* Calha no teto com cabos pendurados, ainda por conectar */}
      <path d="M-960 36H1920M-960 56H1920" stroke="#4a5064" strokeWidth={5} />
      <path d="M-960 46H1920" stroke="#4a5064" strokeWidth={14} strokeDasharray="4 22" />
      <g fill="none" strokeWidth={5} strokeLinecap="round">
        <path d="M70 58Q130 150 216 58" stroke="#00a6d6" />
        <path d="M200 58Q240 112 290 58" stroke="#f2b816" />
        <path className={styles.cabo} d="M846 58Q858 130 832 168" stroke="#00a6d6" />
        <path className={styles.cabo} d="M866 58Q866 118 884 150" stroke="#e5484d" />
      </g>

      {/* Piso elevado, com uma placa aberta mostrando os cabos */}
      <rect x={-960} y={PALCO.chao} width={2880} height={600} fill="#2a3042" />
      <path d={`M-960 ${PALCO.chao + 3}H1920`} stroke="#5a6280" strokeWidth={6} />
      <path d={`M-960 ${PALCO.chao + 34}H1920`} stroke="#1b2030" strokeWidth={56} strokeDasharray="3 93" />
      <rect x={800} y={492} width={104} height={34} fill="#07080d" stroke="#f2b816" strokeWidth={4} strokeDasharray="10 6" />
      <path d="M806 503H898" stroke="#00a6d6" strokeWidth={5} />
      <path d="M806 515H898" stroke="#f2b816" strokeWidth={5} />

      <image href="/assets/obra/bobina.svg" x={96} y={410} width={80} height={70} />
      <image href="/assets/obra/cone.svg" x={184} y={430} width={40} height={52} />
      <image href="/assets/obra/cone.svg" x={812} y={430} width={40} height={52} />
      <image href="/assets/obra/palete.svg" x={546} y={461} width={108} height={22} />
      <image href="/assets/datacenter/rack-fundo.svg" x={690} y={202} width={108} height={280} />
      <text x={744} y={220} textAnchor="middle" className={styles.etiqueta}>
        RACK-01 · {TOTAL_SERVIDORES}U
      </text>
    </g>
  );
}
