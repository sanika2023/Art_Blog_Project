
import { useEffect, useState } from 'react';
import { supabase } from '../client';
import './commentSection.css';

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('content, created_at')
      .eq('post_id', postId)
      .order('created_at', { ascending: true });
    if (!error) setComments(data);
  };

  const handleComment = async () => {

    const { error } = await supabase.from('comments').insert([
      { content: newComment, post_id: postId }
    ]);

    if (!error) {
      setNewComment('');
      fetchComments();
    }
  };

  return (
    <div className="comment-section">
      <h4>Comments</h4>
      <ul>
        {comments.map((c, idx) => (
          <li key={idx}>
            <p>{c.content}</p>
            <small>{new Date(c.created_at).toLocaleString()}</small>
          </li>
        ))}
      </ul>
      <input
        value={newComment}
        onChange={e => setNewComment(e.target.value)}
        placeholder="Write a comment..."
      />
      <button onClick={handleComment}>Post</button>
    </div>
  );
}
