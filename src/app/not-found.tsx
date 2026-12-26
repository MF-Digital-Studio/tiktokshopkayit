import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl font-extrabold">Bu sayfa kayıtlarda yok</h1>
      <Link href="/" className="mt-6 inline-block rounded-full bg-cobalt px-5 py-2.5 font-bold text-cream">Ana sayfaya dön</Link>
    </div>
  );
}
