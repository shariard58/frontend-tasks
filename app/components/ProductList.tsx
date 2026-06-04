"use client";
import { ProductDataType } from "@/type";
import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";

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
      const matchedSearch = p.category
        .toLocaleLowerCase()
        .includes(searchText.toLocaleLowerCase());

      const matchCategory = category === "" || p.category == category;

      const isInStock = !inStockOnly || p.inStock;

      return matchCategory && matchedSearch && isInStock;
    });
  }, [products, searchText, category, inStockOnly]);

  console.log("the category value is here is", category);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <p className="text-sm text-gray-500 mt-1">
          Showing{" "}
          <span className="font-semibold text-gray-700">
            {filteredProducts.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-700">{products.length}</span>{" "}
          products
        </p>
      </div>

      {/* Filters row — category dropdown & inStock checkbox er jonno placeholder rakha holo */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search */}
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search by name…"
          className="flex-1 min-w-48 border border-gray-300 rounded-lg px-4 py-2 text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                     placeholder:text-gray-400 transition"
        />

        {/* TODO: category dropdown এখানে যোগ করো */}
        <select
          onChange={(e) => setCategory(e.target.value)}
          className="
    w-56
    px-4
    py-2.5
    text-sm
    border
    border-gray-300
    rounded-md
    bg-white
    text-gray-700
    shadow-sm
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
    focus:border-blue-500
    cursor-pointer
  "
        >
          <option value="">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Home Appliances">Home Appliances</option>
          <option value="Furniture">Furniture</option>
        </select>
        {/* TODO: inStock checkbox এখানে যোগ করো */}
        <label
          htmlFor=""
          className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
        >
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-blue-500"
          />
          In Stock Only
        </label>
      </div>

      {/* Product grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center text-gray-400">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-sm">
            No products found for &quot;{searchText}&quot;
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
