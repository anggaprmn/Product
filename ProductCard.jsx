import { useEffect, useState } from "react";
import axiosClient from "../lib/axiosClient";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import { useSearchParams } from "next/navigation";

export default function Page() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(null);

  const searchParams = useSearchParams();
  const q = searchParams?.get("q") ?? "";

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    // Fetch with axios
    axiosClient
      .get("/pemasaran/product")
      .then((res) => {
        if (cancelled) return;
        // asumsi response memuat array produk di res.data.data atau res.data
        const data = res?.data?.data ?? res?.data ?? [];
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || "Error fetching");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // filter by query (client-side)
  const filtered = products.filter((p) => {
    if (!q) return true;
    const name = String(p?.name ?? p?.product_name ?? "").toLowerCase();
    return name.includes(q.toLowerCase());
  });

  return (
    <section>
      <div className="mb-4">
        <h2 className="text-2xl font-semibold">Daftar Produk</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Menampilkan {filtered.length} dari {products.length} produk
        </p>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((p) => (
          <ProductCard key={p.id || p.kode || p.product_code} product={p} onClick={() => setSelected(p)} />
        ))}
      </div>

      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}