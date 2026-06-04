import { ProductDataType } from "@/type";

const CATEGORY_COLORS: Record<string, string> = {
  Electronics: "bg-blue-100 text-blue-700",
  Accessories: "bg-purple-100 text-purple-700",
  "Home Appliances": "bg-orange-100 text-orange-700",
  Furniture: "bg-green-100 text-green-700",
};

export default function ProductCard({ product }: { product: ProductDataType }) {
  const categoryColor =
    CATEGORY_COLORS[product.category] ?? "bg-gray-100 text-gray-600";

  return (
    <div
      className={`rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md
                  transition-all duration-200 p-5 flex flex-col gap-3
                  ${!product.inStock ? "opacity-60" : ""}`}
    >
      {/* Top row: category badge + stock indicator */}
      <div className="flex items-center justify-between">
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColor}`}
        >
          {product.category}
        </span>
        <span
          className={`w-2.5 h-2.5 rounded-full ${product.inStock ? "bg-green-400" : "bg-red-400"}`}
          title={product.inStock ? "In Stock" : "Out of Stock"}
        />
      </div>

      {/* Product name */}
      <h2 className="text-base font-semibold text-gray-800 leading-snug">
        {product.name}
      </h2>

      {/* Price + stock label */}
      <div className="mt-auto flex items-center justify-between pt-2 border-t border-gray-100">
        <p className="text-lg font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </p>
        {product.inStock ? (
          <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
            In Stock
          </span>
        ) : (
          <span className="text-xs font-medium text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
            Out of Stock
          </span>
        )}
      </div>
    </div>
  );
}
