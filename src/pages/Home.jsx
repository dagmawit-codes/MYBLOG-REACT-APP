import { useState, useEffect } from "react";
import PostCard from "../components/PostCard";
import samplePosts from "../data/samplePosts";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }
        return response.json();
      })
      .then((data) => {
        const readablePosts = data
          .slice(0, samplePosts.length)
          .map((post, index) => ({
            ...post,
            title: samplePosts[index].title,
            body: samplePosts[index].body,
          }));

        setPosts(readablePosts);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading posts...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (posts.length === 0) {
    return <p>No posts available.</p>;
  }

  return (
    <div className="home">
      <h1>Welcome to MyBlog</h1>
      <p>Read the latest posts below.</p>

      <div className="post-list">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export default Home;
