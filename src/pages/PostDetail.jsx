
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../client';
import '../styles/PostDetail.css';


export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, []);

  const fetchPost = async () => {
    const { data, error } = await supabase.from('posts').select().eq('id', id).single();
    if (data) setPost(data);
  };

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select()
      .eq('post_id', id)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching comments:', error.message);
      return;
    }

    setComments(data);
  };


  const handleComment = async () => {
    const { error } = await supabase.from('comments').insert([
      { content: newComment, post_id: id }
    ]);

    if (error) {
      alert('Error posting comment: ' + error.message);
      console.error(error);
      return;
    }

    setNewComment('');
    fetchComments();
  };


  const handleUpvote = async () => {
    await supabase.from('posts').update({ upvotes: post.upvotes + 1 }).eq('id', id);
    fetchPost();
  };

  const handleDelete = async () => {
    await supabase.from('posts').delete().eq('id', id);
    navigate('/');
  };

  if (!post) return <div>Loading...</div>;

  return (
    <div className="post-container">
        <h2 className="post-title">{post.title}</h2>
        {post.image_url && <img src={post.image_url} alt={post.title} width="300" />}
        <p>{post.content}</p>
        <p>{post.upvotes} upvotes</p>
        <div className="button-group">
        <button onClick={handleUpvote}>Upvote</button>
        <button onClick={() => navigate(`/edit/${id}`)}>Edit</button>
        <button onClick={handleDelete}>Delete</button>
        </div>

      <div className="comments-section">
        <h3>Comments</h3>
        <ul>
          {comments.map(c => (
            <li key={c.id}>{c.content}</li>
          ))}
        </ul>
        <div className="comment-input">
        <input value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="Write a comment..." />
        <button onClick={handleComment}>Comment</button>
        </div>
      </div>
    </div>
  );
}
