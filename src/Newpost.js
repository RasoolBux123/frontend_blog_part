import React, { useState } from 'react';
import './newpost.css';

const BASE_URL = 'http://localhost:8002/';

function Newpost({ onPostCreated }) {
  const [image, setImage] = useState(null);
  const [text, setText] = useState('');
  const [creator, setCreator] = useState('');
  const [title, setTitle] = useState('');

  const handleImageChange = (event) => {
    if (event.target.files[0]) {
      setImage(event.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!image || !title || !text || !creator) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    try {
      // Upload image
      const formData = new FormData();
      formData.append('image', image);

      const imageRes = await fetch(BASE_URL + 'post/image', {
        method: 'POST',
        body: formData
      });

      const imageData = await imageRes.json();

      // Create post
      const postRes = await fetch(BASE_URL + 'post/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image_url: imageData.post.image_url, // ✅ backend ke response se image_url lena
          title: title,
          content: text,
          creator: creator
        })
      });

      if (postRes.ok) {
        const newPost = await postRes.json();
        alert("✅ Post created successfully!");

        // Clear fields
        setImage(null);
        setText('');
        setTitle('');
        setCreator('');
        document.getElementById("fileinput").value = "";

        // 🔥 Notify parent (App.js) about new post
        if (onPostCreated) {
          onPostCreated(newPost);
        }
      } else {
        alert("❌ Error creating post!");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Something went wrong!");
    }
  };

  return (
    <div className="newpost_content">
      <input type="file" id="fileinput" onChange={handleImageChange} accept="image/*" />
      <input type="text" placeholder="Creator" value={creator} onChange={(e) => setCreator(e.target.value)} />
      <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Write content here..." value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={handleSubmit}>Create Post</button>
    </div>
  );
}

export default Newpost;
