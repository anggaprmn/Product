export default function ProductModal({ product, onClose }) {
  if (!product) return null;
  const title = product?.name ?? product?.product_name ?? "Detail Produk";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>

      <div className="relative bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-lg w-[90%] md:w-2/3 p-6 z-10 shadow-lg">
        <button onClick={onClose} className="absolute top-3 right-3 px-3 py-1 border rounded">X</button>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="md:w-1/3">
            {product?.image ? <img src={product.image} alt={title} className="w-full h-48 object-contain" /> : <div className="h-48 bg-gray-100 dark:bg-slate-700 flex items-center justify-center">No Image</div>}
          </div>
          <div className="md:w-2/3">
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <p className="text-sm mb-2">{product?.description ?? product?.deskripsi ?? "-"}</p>
            <p className="text-sm">Kode: {product?.kode ?? product?.product_code ?? "-"}</p>
            <p className="text-sm">Harga: {product?.price ?? product?.harga ?? "-"}</p>
            
          </div>
        </div>
      </div>
    </div>
  );
}