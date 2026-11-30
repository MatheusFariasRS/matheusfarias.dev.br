import CenaObra from "@/components/cena-obra/CenaObra";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.pagina}>
      <header className={styles.texto}>
        <h1>Matheus Farias</h1>
        <p className={styles.aviso}>Site em construção</p>
        <p>Engenharia de Dados / Cloud</p>
        <nav className={styles.links} aria-label="Perfis">
          <a href="https://github.com/MatheusFariasRS">GitHub</a>
          <a href="https://www.linkedin.com/in/matheus-aguiar-farias">LinkedIn</a>
        </nav>
      </header>
      <CenaObra />
    </main>
  );
}
