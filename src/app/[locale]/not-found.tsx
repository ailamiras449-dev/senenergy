import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-navy-900 px-6 text-center text-white">
      <p className="text-7xl font-semibold text-brand">404</p>
      <p className="text-white/70">Бет табылмады · Страница не найдена · Page not found</p>
      <Link href="/" className="btn-primary">SENEnergy</Link>
    </main>
  );
}
