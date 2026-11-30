import { useEffect, useState } from "react";

/**
 * Segundos decorridos, atualizado a cada quadro. Fica parado no instante
 * inicial quando o sistema pede para reduzir movimento.
 */
export function useRelogio(inicial: number) {
  const [tempo, setTempo] = useState(inicial);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let anterior: number | undefined;
    let id = requestAnimationFrame(function quadro(agora) {
      // Limita o salto ao voltar de uma aba que estava escondida.
      const delta = anterior === undefined ? 0 : Math.min(0.1, (agora - anterior) / 1000);
      anterior = agora;
      setTempo((t) => t + delta);
      id = requestAnimationFrame(quadro);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return tempo;
}
