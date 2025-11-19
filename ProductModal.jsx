export default function ProductCard({ product, onClick }) {
  const title = product?.name ?? product?.product_name ?? "No name";
  const price = product?.price ?? product?.harga ?? "-";

  return (
    <div className="border rounded-md p-3 bg-white dark:bg-slate-800 shadow-sm">
      <div className="h-40 bg-gray-100 dark:bg-slate-700 rounded-md mb-3 flex items-center justify-center">
        {/* Jika ada gambar, tampilkan */}
        {product?.image ? (
          // asumsi URL lengkap
          <img src={product.image} alt={title} className="max-h-full object-contain" />
        ) : (
          <span className="text-sm text-slate-500">No image</span>
        )}
      </div>

      <h3 className="font-medium">{title}</h3>
      <p className="text-sm text-slate-500">{price}</p>

      <div className="mt-3 flex gap-2">
        <button onClick={onClick} className="px-3 py-1 rounded-md bg-blue-600 text-white text-sm">
          Lihat
        </button>
      </div>
    </div>
  );
}