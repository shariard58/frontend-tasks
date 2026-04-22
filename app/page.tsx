"use client";
import { User } from "@/type";
import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
export default function Home() {
  const [data, setData] = useState<User[]>();
  useEffect(() => {
    const controller = new AbortController();
    async function fetchUserData() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();
        setData(data);
      } catch (error) {
        console.log("the error is here", error);
      }
    }

    fetchUserData();

    // cleanup fucntion

    return () => {
      controller.abort();
    };
  }, []);

  console.log("the api data is", data);

  return (
    <div className="h-screen flex justify-center p-8">
      <div>
        <h2 className="text-center mb-2 text-2xl font-bold">Users</h2>
        <div className="grid grid-cols-3 gap-4">
          {data.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </div>
    </div>
  );
}
