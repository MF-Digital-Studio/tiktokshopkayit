const WORDS = ["Ürün", "Video", "Canlı yayın", "Creator", "Marka", "Sipariş", "Komisyon"];

/** Süs amaçlı kayan bant; ekran okuyuculardan gizli. */
export function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-x-clip py-3">
    <div className="relative z-10 -mx-4 -rotate-2 overflow-hidden border-y-4 border-night bg-cyan py-3 text-night">
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {[...WORDS, ...WORDS].map((word, i) => (
              <span key={i} className="flex items-center gap-8 pr-8 font-display text-3xl whitespace-nowrap uppercase">
                {word}
                <span className="text-pink">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}
