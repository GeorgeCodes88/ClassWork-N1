import React, { useEffect, useState } from "react";
import { UserCard } from "./UserCard";

export const UserList = () => {
  const API = `https://jsonplaceholder.typicode.com/users`;
  const [user, setUser] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(API);
        const data = await res.json([{}]);
        setUser(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchUsers();
  }, []);
  return (
    <>
      <h1>User Directory</h1>
      <hr />
      {user.map((userObj) => (
        <UserCard key={userObj.id} userId={userObj.id} />
      ))}
      {/* <UserCard key={id.id} /> */}
    </>
  );
};
