"use client";
import { useEffect, useState } from "react";
export default function UserInfo() {
  const [userData, setUserData] = useState(null);
  useEffect(() => {
    async function fetchData() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1",
      );

      const data = await response.json();
      setUserData(data);
    }

    fetchData();
  });

  console.log("I want to see the user data response is", userData);
  return (
    <div>
      <h2>User Profile</h2>

      <p>
        <b>Name : </b> {userData?.name}
      </p>

      <p>
        <b>Email :</b> {userData?.email}
      </p>

      <p>
        <b>City :</b>
        {userData?.address?.city}
      </p>
    </div>
  );
}
