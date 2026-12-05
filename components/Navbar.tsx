/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Static navigation bar for the IMR movies portal. It takes no
 * inputs. It renders the brand link and links to the Home and Movies pages
 * using the Next.js Link component. The output is a dark navigation bar that
 * appears on every page through the root layout. It holds no state and does
 * no data fetching.
 */
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold">🎬 IMR</Link>
        <ul className="flex gap-6">
          <li><Link href="/" className="hover:text-amber-400">Home</Link></li>
          <li><Link href="/movies" className="hover:text-amber-400">Movies</Link></li>
        </ul>
      </div>
    </nav>
  );
}