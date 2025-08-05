
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../client';
import '../styles/EditPost.css';


export default function EditPost() {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      const { data } = await supabase.from('posts').select().eq('id', id).single();
      setTitle(data.title);
      setContent(data.content);
      setImageUrl(data.image_url);
    };
    fetchPost();
  }, [id]);

  const handleUpdate = async () => {
    await supabase.from('posts').update({ title, content, image_url: imageUrl }).eq('id', id);
    navigate(`/post/${id}`);
  };

  return (
    <div className="edit-container">
      <h2>Edit Post</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Content" />
      <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="Image URL" />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
