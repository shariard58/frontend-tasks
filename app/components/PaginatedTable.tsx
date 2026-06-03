"use client";
import { useState } from "react";
import type { Post } from "../types";
import Pagination from "./Pagination";
import Table from "./Table";

const ROWS_PER_PAGE = 10;

export default function PaginatedTable({ data }: { data: Post[] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [goToInput, setGoToInput] = useState("");

  const totalPages = Math.ceil(data.length / ROWS_PER_PAGE);
  const startIndex = (currentPage - 1) * ROWS_PER_PAGE;
  const currentRows = data.slice(startIndex, startIndex + ROWS_PER_PAGE);

  function handlePageChange(page: number) {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  }

  function handleGoTo(e: React.FormEvent) {
    e.preventDefault();
    const page = parseInt(goToInput, 10);
    if (!isNaN(page)) {
      handlePageChange(page);
    }
    setGoToInput("");
  }

  return (
    <div className="w-full max-w-5xl px-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-800">Posts</h1>
        <span className="text-sm text-gray-500">
          {data.length} records total
        </span>
      </div>

      <Table data={currentRows} />

      {/* Footer: Pagination + Go-to-page */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />

        {/* Go-to-page */}
        <form onSubmit={handleGoTo} className="flex items-center gap-2 text-sm">
          <label
            htmlFor="go-to-page"
            className="text-gray-600 whitespace-nowrap"
          >
            Go to page:
          </label>
          <input
            id="go-to-page"
            type="number"
            min={1}
            max={totalPages}
            value={goToInput}
            onChange={(e) => setGoToInput(e.target.value)}
            className="w-16 px-2 py-1 border border-gray-300 rounded text-center focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="—"
          />
          <button
            type="submit"
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition cursor-pointer"
          >
            Go
          </button>
        </form>
      </div>
    </div>
  );
}
