import { useEffect, useState } from "react";
import { PostItem } from "./PostItem";

export const PostList = ({ userId }) => {
  const [posts, setPosts] = useState([]);
  const API = `https://jsonplaceholder.typicode.com/posts?$userId=${userId}`;
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(API);
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchPosts();
  }, [userId]);

  if (!posts.length) return <p>Loading posts...</p>;

  return (
    <>
      {posts.map((k) => (
        <PostItem key={k.id} postId={k.id} />
      ))}
    </>
  );
};
