"use client";

import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    const controller = new AbortController();

    async function fetchUserData() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal },
        );
        const data = await response.json();
        console.log("users:", data);
      } catch (error) {
        console.error("users error:", error);
      }
    }

    fetchUserData();

    return () => {
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPostsData() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal },
        );
        const data = await response.json();
        console.log("posts:", data);
      } catch (error) {
        console.error("posts error:", error);
      }
    }

    fetchPostsData();

    return () => {
      controller.abort();
    };
  }, []);
  return (
    <div className="flex justify-center items-center h-screen">
      <p>This is shariar Duke</p>
    </div>
  );
}
