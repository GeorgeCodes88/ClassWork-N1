import React, { useEffect, useState } from "react";
import { PostList } from "./PostList";

export const UserCard = ({ userId = 1 }) => {
  const API = `https://jsonplaceholder.typicode.com/users?id=${userId}`;
  const [user, setUser] = useState();
  const [visable, setVisable] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(API);
        const data = await res.json();
        setUser(data[0]);
      } catch (err) {
        console.log(err);
      }
    };
    fetchUsers();
  }, [userId]);

  const handleClick = () => {
    setVisable(!visable);
  };

  if (!user) return null;
  return (
    <ul>
      <li>{user.name}</li>
      <li>{user.username}</li>
      <li>{user.email}</li>
      <li>{user.phone}</li>
      <button onClick={() => handleClick()}>{visable ? "Hide" : "Show"}</button>
      {visable && <PostList userId={user.id} />}
    </ul>
  );
};
