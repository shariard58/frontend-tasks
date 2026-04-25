"use client";

import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    async function fetchUserData() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const data = await response.json();
      console.log("the data is", data);
      try {
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchUserData();
  }, []);

  useEffect(() => {
    async function fetcPostsData() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const data = await response.json();
      console.log("the data is", data);
      try {
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetcPostsData();
  });
  return (
    <div className="flex justify-center items-center h-screen">
      <p>This is shariar Duke</p>
    </div>
  );
}
