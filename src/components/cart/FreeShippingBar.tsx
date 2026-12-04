import { formatPrice } from "@/lib/format";
import { FREE_SHIPPING_MIN } from "@/lib/shipping";

type Props = {
  subtotal: number; // em reais
  currency: string;
};

export function FreeShippingBar({ subtotal, currency }: Props) {
  const falta = Math.max(FREE_SHIPPING_MIN - subtotal, 0);
  const progresso = Math.min(subtotal / FREE_SHIPPING_MIN, 1);
  const conquistado = falta === 0;

  return (
    <div className="border-b border-ink/15 px-5 py-4">
      {/* aria-live: leitores de tela anunciam quando o texto muda */}
      <p
        aria-live="polite"
        className="font-mono text-label uppercase tracking-widest"
      >
        {conquistado ? (
          "Você ganhou frete grátis"
        ) : (
          <>
            Faltam {formatPrice(falta.toFixed(2), currency)} para o frete grátis
          </>
        )}
      </p>

      <div
        role="progressbar"
        aria-label="Progresso para o frete grátis"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progresso * 100)}
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ink/15"
      >
        {/* scaleX anima na GPU (sem recalcular layout) e respeita reduced-motion */}
        <div
          className="h-full origin-left bg-moss transition-transform duration-500 motion-reduce:transition-none"
          style={{ transform: `scaleX(${progresso})` }}
        />
      </div>
    </div>
  );
}
