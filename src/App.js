import './App.css';
import React, { useEffect, useState } from 'react';
import Post from './Post';  
import Newpost from './Newpost'; 

const BASE_URL = 'http://localhost:8002/';

function App() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = () => {
    fetch(BASE_URL + 'post/all')
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch posts");
        return res.json();
      })
      .then(data => setPosts(data.reverse()))
      .catch(error => {
        console.error(error);
        alert("Error fetching posts");
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // 🔥 Add new post instantly without reload
  const handleNewPost = (newPost) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  // ❌ Remove deleted post instantly
  const handleDeletePost = (id) => {
    setPosts(prevPosts => prevPosts.filter(p => p.id !== id));
  };

  return (
    <div className="App">
      <div className='blog_title'>Open City Blog</div>

      <div className='newpost'>
        <Newpost onPostCreated={handleNewPost} />
      </div>

      <div className='app_posts'>
        {posts.map((post) => (
          <Post 
            key={post.id} 
            post={post} 
            onDelete={handleDeletePost}   // ✅ pass callback to Post
          />
        ))}
      </div>
    </div>
  );
}

export default App;
