
import { useState } from 'react';
import { supabase } from '../client';
import { useNavigate } from 'react-router-dom';
import '../styles/EditPost.css';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const navigate = useNavigate();
/*
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase.from('posts').insert([{
      title,
      content,
      image_url: imageUrl,
      user_id: user.id,
      upvotes: 0
    }]);

    if (error) {
      alert('Error creating post: ' + error.message);
    } else {
      navigate('/');
    }
  };*/

    const handleSubmit = async (e) => {
    e.preventDefault();

    const { error } = await supabase.from('posts').insert([{
      title,
      content,
      image_url: imageUrl,
      upvotes: 0
    }]);

    if (error) {
      alert('Error creating post: ' + error.message);
    } else {
      navigate('/');
    }
  };


  return (
    <div className ="edit-container">
      <h2>Create a New Art Post</h2>
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Post Title" required />
        <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Post Content" />
        <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="Image URL (optional)" />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
