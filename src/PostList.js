import React, { useEffect, useState } from "react";
import './post.css';

const BASE_URL = "http://localhost:8002/";

function PostList() {
  const [posts, setPosts] = useState([]);

  // ✅ Fetch posts on component mount
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(BASE_URL + "post/all");
        if (!res.ok) throw new Error("Failed to fetch posts");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error("⚠️ Error fetching posts:", err);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="posts_container">
      {posts.length === 0 ? (
        <p>No posts yet!</p>
      ) : (
        posts.map((post, index) => (
          <div className="post_card" key={index}>
            <img
              src={`${BASE_URL}${post.image_url}`}
              alt={post.title}
              className="post_image"
            />
            <h2 className="post_title">{post.title}</h2>
            <p className="post_content">{post.content}</p>
            <span className="post_creator">By: {post.creator}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default PostList;
