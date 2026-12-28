import { domain, roleName, type Role } from "@/content/site";

export type CardData = {
  role: Role;
  name?: string;
  detail?: string;
  tags?: string[];
  /** 0–100 */
  progress: number;
  stamped?: boolean;
};

const rowLabel = "text-[0.65rem] font-bold tracking-[0.2em] text-night/55 uppercase";

/** Form doldukça dolan başvuru etiketi (kargo etiketi görünümünde). */
export function Card({ role, name, detail, tags = [], progress, stamped }: CardData) {
  const brand = role === "brand";
  return (
    <div className="relative w-full max-w-sm rotate-2 bg-paper text-night shadow-[0_24px_60px_rgb(0_0_0/0.6)] transition-transform duration-300 hover:rotate-0">
      {/* bant */}
      <span aria-hidden="true" className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-3 bg-cyan/85" />
      <div className="flex items-stretch justify-between border-b-2 border-night">
        <span className="px-5 pt-6 pb-3 font-display text-2xl uppercase">Başvuru fişi</span>
        <span className={`grid min-w-24 place-items-center px-3 font-display text-xl uppercase ${brand ? "bg-pink" : "bg-cyan"}`}>{roleName[role]}</span>
      </div>
      <div className="border-b border-dashed border-night/50 px-5 py-4">
        <p className={rowLabel}>Kimden</p>
        <p className="mt-1 truncate font-display text-4xl leading-tight uppercase">{name || "Adın burada"}</p>
        <p className="truncate text-sm font-semibold">{detail || (brand ? "Markanın adı" : "@kullaniciadi")}</p>
      </div>
      <div className="border-b border-dashed border-night/50 px-5 py-4">
        <p className={rowLabel}>İçerik</p>
        <p className="mt-1 h-10 overflow-hidden text-sm font-semibold">
          {tags.length ? `${tags.slice(0, 4).join(" / ")}${tags.length > 4 ? ` +${tags.length - 4}` : ""}` : "Kategorin"}
        </p>
      </div>
      <div className="px-5 py-4">
        <div className="flex justify-between">
          <span className={rowLabel}>Doluluk</span>
          <span className="text-xs font-extrabold">%{progress}</span>
        </div>
        <div className="mt-1.5 h-3 border-2 border-night" role="progressbar" aria-label="Kayıt doluluğu" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-night transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
        <span aria-hidden="true" className="barcode mt-4 block h-12 w-full" />
        <p className="mt-1.5 text-center text-[0.65rem] font-bold tracking-[0.3em]">{domain}</p>
      </div>
      {stamped && (
        <span className="stamp absolute top-1/2 left-1/2 -mt-7 -ml-28 w-56 border-4 border-pink bg-paper/95 py-2 text-center font-display text-4xl text-pink uppercase">
          Alındı
        </span>
      )}
    </div>
  );
}
