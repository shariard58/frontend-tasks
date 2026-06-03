"use client";
import { useEffect, useState } from "react";
import PaginatedTable from "./components/PaginatedTable";
import type { Post } from "./types";

type FetchState = "idle" | "loading" | "error" | "success";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [fetchState, setFetchState] = useState<FetchState>("idle");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setFetchState("loading");
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`HTTP error — status: ${response.status}`);
        }

        const data: Post[] = await response.json();
        setPosts(data);
        setFetchState("success");
      } catch (error: unknown) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        setFetchState("error");
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, []);

  if (fetchState === "loading" || fetchState === "idle") {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
          <span className="text-sm">Loading posts…</span>
        </div>
      </div>
    );
  }

  if (fetchState === "error") {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="flex flex-col items-center gap-3 text-red-500">
          <span className="text-4xl">⚠️</span>
          <p className="text-sm font-medium">Failed to load posts.</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-2 px-4 py-2 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen py-10">
      <PaginatedTable data={posts} />
    </div>
  );
}
