import React, { useState, useEffect } from 'react';   
import './post.css';   

const BASE_URL = 'http://localhost:8002/';

function Post({ post, onDelete }) {   // ✅ receive onDelete from App
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (post.image_url) {
      setImageUrl(BASE_URL + post.image_url);
    }
  }, [post]);   

  // ❌ Delete handler
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const res = await fetch(BASE_URL + `post/delete/${post.id}`, {
        method: "DELETE"
      });

      if (res.ok) {
        alert("✅ Post deleted successfully!");
        onDelete(post.id);  // ✅ update UI in App.js
      } else {
        const err = await res.json();
        alert("❌ Failed to delete post: " + (err.detail || ""));
      }
    } catch (error) {
      console.error(error);
      alert("⚠️ Something went wrong while deleting post!");
    }
  };

  return (
    <div className="post">
      <img className="post_image" src={imageUrl} alt={post.title} />  
      <div className='content'> 
        <div className='post_title'> {post.title} </div>
        <div className='post_creator'>by {post.creator} </div>
        <div className='post_content'> {post.content} </div>
        <button onClick={handleDelete}> ❌ Delete post </button>
      </div>
    </div>
  );
}

export default Post;
