import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import samplePosts from "../data/samplePosts";

function PostDetail() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Post not found");
        }
        return response.json();
      })
      .then((data) => {
        const sample = samplePosts[data.id - 1];

        if (!sample) {
          throw new Error("Post not found");
        }

        setPost({
          ...data,
          title: sample.title,
          body: sample.body,
        });

        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading post...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="post-detail">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <p>Post ID: {post.id}</p>
    </div>
  );
}

export default PostDetail;
