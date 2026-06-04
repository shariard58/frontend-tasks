"use client";
import { ProductDataType } from "@/type";
import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";

const CATEGORIES = [
  "Electronics",
  "Accessories",
  "Home Appliances",
  "Furniture",
];

export default function ProductList({
  products,
}: {
  products: ProductDataType[];
}) {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesName = p.name
        .toLowerCase()
        .includes(searchText.toLowerCase());
      const matchesCategory = category === "" || p.category === category;
      const matchesStock = !inStockOnly || p.inStock;
      return matchesName && matchesCategory && matchesStock;
    });
  }, [products, searchText, category, inStockOnly]);

  const isFiltered = searchText !== "" || category !== "" || inStockOnly;

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-end justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Products</h1>
          <p className="text-sm text-gray-500 mt-1">
            Showing{" "}
            <span className="font-semibold text-gray-700">
              {filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-700">
              {products.length}
            </span>{" "}
            products
          </p>
        </div>

        {/* Clear filters button */}
        {isFiltered && (
          <button
            onClick={() => {
              setSearchText("");
              setCategory("");
              setInStockOnly(false);
            }}
            className="text-xs text-blue-500 hover:text-blue-700 underline underline-offset-2 transition cursor-pointer"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search input */}
        <div className="relative flex-1 min-w-48">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">
            🔍
          </span>
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search by name…"
            className="w-full border border-gray-300 rounded-lg pl-9 pr-4 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                       placeholder:text-gray-400 bg-white transition"
          />
        </div>

        {/* Category dropdown */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-48 px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white
                     text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400
                     focus:border-transparent cursor-pointer transition appearance-none"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* In Stock toggle */}
        <label
          htmlFor="instock-toggle"
          className="flex items-center gap-2.5 cursor-pointer select-none group"
        >
          <div className="relative">
            <input
              id="instock-toggle"
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="sr-only peer"
            />
            <div
              className="w-10 h-5 bg-gray-200 rounded-full peer
                         peer-checked:bg-blue-500 transition-colors duration-200"
            />
            <div
              className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow
                         transition-transform duration-200 peer-checked:translate-x-5"
            />
          </div>
          <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
            In Stock Only
          </span>
        </label>
      </div>

      {/* Product grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center text-gray-400">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-sm font-medium text-gray-500">
            No products match your filters.
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Try adjusting your search or clearing the filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
