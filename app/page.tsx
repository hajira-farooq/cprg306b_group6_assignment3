/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Home page for the IMR movies portal. It takes no inputs. It
 * displays a short welcome message about the Internet Movies Rental Company
 * and a link to the movies list. The output is a centred welcome section on
 * the root route. It holds no state and does no data fetching.
 */

import Link from "next/link";

export default function HomePage() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold">Welcome to IMR</h1>
      <p className="mx-auto mt-4 max-w-xl text-slate-600">
        The Internet Movies Rental Company. Browse our catalogue and keep it up
        to date.
      </p>
      <Link
        href="/movies"
        className="mt-8 inline-block rounded bg-amber-500 px-6 py-3 font-medium"
      >
        Browse movies
      </Link>
    </section>
  );
}