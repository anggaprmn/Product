import { useTheme } from "next-themes";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams?.get("q") ?? "";
  const [q, setQ] = useState(initialQuery);

  useEffect(() => {
    setQ(initialQuery);
  }, [initialQuery]);

  function submitSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    router.push(`/?${params.toString()}`);
  }

  return (
    <header className="bg-gray-100 dark:bg-slate-800 p-4">
      <div className="container mx-auto flex flex-col md:flex-row gap-3 items-center justify-between">
        <Link href="/">
          <h1 className="text-xl font-semibold">Produk</h1>
        </Link>

        <form onSubmit={submitSearch} className="flex gap-2 w-full md:w-auto">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari produk..."
            className="px-3 py-2 rounded-md border focus:outline-none w-full md:w-80 bg-white dark:bg-slate-700"
          />
          <button className="px-3 py-2 rounded-md bg-blue-600 text-white">Search</button>
        </form>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="px-3 py-2 rounded-md border"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </header>
  );
}