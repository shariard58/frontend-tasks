import { ProductDataType } from "@/type";

export default function ProductCard({ product }: { product: ProductDataType }) {
  return (
    <div className="rounded-2xl bg-white shadow-md hover:shadow-xl transition-shadow p-4 flex flex-col gap-3">
      {/* Product Name */}
      <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>

      {/* Category */}
      <span className="w-fit text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
        {product.category}
      </span>

      {/* Price */}
      <p className="text-xl font-bold text-gray-900">${product.price}</p>

      {/* Stock Status */}
      <div className="mt-auto">
        {product.inStock ? (
          <span className="text-sm font-medium text-green-600">
            ✅ In Stock
          </span>
        ) : (
          <span className="text-sm font-medium text-red-500">
            ❌ Out of Stock
          </span>
        )}
      </div>
    </div>
  );
}
