/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Footer component for the IMR movies portal. It takes no
 * inputs. It displays the company name, tagline, address, email and phone,
 * and calculates the current year for the copyright line. The output is a
 * dark footer shown on every page through the root layout. It holds no state
 * and does no data fetching.
 */
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-5xl gap-4 px-4 py-8 sm:grid-cols-2">
        <div>
          <h2 className="font-semibold text-white">Internet Movies Rental Company</h2>
          <p className="text-sm">Your favourite films, delivered.</p>
        </div>
        <div className="text-sm">
          <p>123 Main Street, Calgary, AB</p>
          <p>Email: support@imr-movies.example</p>
          <p>Phone: (403) 555-0199</p>
        </div>
      </div>
      <p className="border-t border-slate-700 py-3 text-center text-xs">
        © {new Date().getFullYear()} IMR. All rights reserved.
      </p>
    </footer>
  );
}