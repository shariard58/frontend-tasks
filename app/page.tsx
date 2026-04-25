"use client";
import { User } from "@/type";
import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
export default function Home() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  useEffect(() => {
    const controller = new AbortController();
    async function fetchUserData() {
      setLoading(true);
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal },
        );
        const data = await response.json();
        setData(data);
      } catch (error) {
        console.log("the error is here", error);
      } finally {
        setLoading(false);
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading ? (
            <div className="col-span-full flex justify-center items-center py-10">
              <div className="w-6 h-6 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
            </div>
          ) : data.length > 0 ? (
            data.map((user) => <UserCard key={user.id} user={user} />)
          ) : (
            <div className="flex justify-center items-center col-span-full">
              <p className="text-center">No data available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
