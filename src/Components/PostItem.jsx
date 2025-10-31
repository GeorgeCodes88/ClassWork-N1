import React from "react";
import { useState, useEffect } from "react";

export const PostItem = ({ postId }) => {
  const [post, setPost] = useState();
  const API = `https://jsonplaceholder.typicode.com/posts/${postId}`;

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(API);
        const data = await res.json();
        setPost(data);
      } catch (err) {
        console.log("error happened", err);
      }
    };
    fetchPosts();
  }, [postId]);

  if (!post) return null;

  return (
    <>
      <div key={post.id}>
        <h3>{post.title}</h3>
        <p>{post.body}</p>
      </div>
    </>
  );
};
