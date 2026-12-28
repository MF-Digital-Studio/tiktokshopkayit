import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="split font-display text-6xl uppercase">Bu sayfa kayıtlarda yok</h1>
      <Link href="/" className="mt-8 inline-block rounded-xl bg-white px-6 py-3 font-extrabold text-night">Ana sayfaya dön</Link>
    </div>
  );
}
