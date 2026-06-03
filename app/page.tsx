"use client";
import { useEffect, useState } from "react";
import PaginatedTable from "./components/PaginatedTable";
type userDataType = {
  id: number;
  userId: number;
  title: string;
  body: string;
};
export default function Home() {
  const [userData, setUserData] = useState<userDataType[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    async function fetchData() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?utm_source=chatgpt.com",
          { signal },
        );
        const data = await response.json();
        setUserData(data);
      } catch (error) {
        if (error.name === "AbortError") {
          // fetch cancel হয়েছে, ignore করো
          return;
        }
        console.error("Error fetching data", error);
      }
    }

    fetchData();

    // clean up fucntion for aboartcontroller
    return () => {
      controller.abort();
    };
  }, []);

  console.log("the userData is", userData);
  return (
    <div className="flex justify-center items-center h-screen">
      <PaginatedTable data={userData} />
    </div>
  );
}
