import Link from "next/link";

export default function NavbarComponent() {
  return (
    <div className="border-b border-pink-400/20 bg-blue-950/70 px-4 text-sky-50 shadow-[0_12px_40px_rgba(4,7,25,0.65)] backdrop-blur-lg sm:px-0">
      <ul className="mx-auto flex w-full max-w-4xl flex-col items-center gap-2 py-3 text-center text-xs font-semibold uppercase tracking-[0.35em] text-blue-100 sm:flex-row sm:items-center sm:justify-center sm:gap-4 sm:px-6 sm:py-4 sm:text-sm">
        <li>
          <Link
            href="/"
            className="focus-outline flex w-full justify-center rounded-full px-4 py-2 text-center transition hover:bg-white/10 hover:text-pink-200 sm:w-auto"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/info"
            className="focus-outline flex w-full justify-center rounded-full px-4 py-2 text-center transition hover:bg-white/10 hover:text-pink-200 sm:w-auto"
          >
            Informatie
          </Link>
        </li>
        <li>
          <Link
            href="/ontspanning"
            className="focus-outline flex w-full justify-center rounded-full px-4 py-2 text-center transition hover:bg-white/10 hover:text-pink-200 sm:w-auto"
          >
            Ontspanning
          </Link>
        </li>
        <li>
          <Link
            href="/mindfulness"
            className="focus-outline flex w-full justify-center rounded-full px-4 py-2 text-center transition hover:bg-white/10 hover:text-pink-200 sm:w-auto"
          >
            Rust
          </Link>
        </li>
      </ul>
    </div>
  );
}
