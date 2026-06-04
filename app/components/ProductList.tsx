"use client";
import { ProductDataType } from "@/type";
import { useState } from "react";
import ProductCard from "./ProductCard";
export default function ProductList({
  products,
}: {
  products: ProductDataType[];
}) {
  const [searchText, setSearchText] = useState("");
  console.log("the products are here is", products);
  const filterProducts = products.filter((p) =>
    p.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
  );
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-md font-bold">Products :</h2>

      <div className="my-1">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search Product By Name"
          className="border rounded-sm px-3 py-2 "
        />
      </div>

      <div className="grid grid-cols-4 gap-2">
        {filterProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
