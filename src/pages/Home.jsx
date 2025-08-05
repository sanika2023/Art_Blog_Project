
import { useEffect, useState } from 'react';
import { supabase } from '../client';
import { Link } from 'react-router-dom';
import '../styles/Home.css'
export default function Home() {
  const [posts, setPosts] = useState([]);
  const [sortBy, setSortBy] = useState('created_at');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPosts();
  }, [sortBy, search]);

  const fetchPosts = async () => {
    let query = supabase
      .from('posts')
      .select('*')
      .order(sortBy, { ascending: false });

    if (search) {
      query = supabase
        .from('posts')
        .select('*')
        .ilike('title', `%${search}%`)
        .order(sortBy, { ascending: false }); // re-add order
    }

    const { data, error } = await query;
    if (error) console.error(error);
    else setPosts(data);
  };


  return (
    <div>
      <div className="container">
      <h2>Art Feed</h2>
      <input placeholder="Search by title..." value={search} onChange={e => setSearch(e.target.value)} />
      <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
        <option value="created_at">Newest</option>
        <option value="upvotes">Most Upvoted</option>
      </select>

      <ul>
         {posts.map(post => (
          <li key={post.id} className="post-card">
            <Link to={`/post/${post.id}`} className="card-link">
              <div className="card-content">
                <div className="card-text">
                  <h3>{post.title}</h3>
                  <p>{new Date(post.created_at).toLocaleString()}</p>
                  <p>{post.upvotes} upvotes</p>
                </div>
                <div className="card-image">
                  <img src={post.image_url} alt={post.title} />
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
}
