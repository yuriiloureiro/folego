"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
});

// Atualiza a cada 30s. useSyncExternalStore evita erro de hidratação:
// o servidor mostra "--:--" e o navegador troca pela hora real.
function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}
const getSnapshot = () => formatter.format(new Date());
const getServerSnapshot = () => "--:--";

export function LiveClock() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <p className="font-mono text-label uppercase tracking-widest">
      Rio de Janeiro · <time>{time}</time>
    </p>
  );
}
