"use client";
import { useEffect } from "react";
import UserCard from "./components/UserCard";
export default function Home() {
  useEffect(() => {
    async function fetchUserData() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();
        console.log("the data is", data);
      } catch (error) {
        console.log("the error is here", error);
      }
    }

    fetchUserData();
  }, []);

  return (
    <div className="h-screen flex justify-center items-center">
      <UserCard />
    </div>
  );
}
