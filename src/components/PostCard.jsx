import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <div className="post-card">
      <h3>
        <Link to={`/posts/${post.id}`}>{post.title}</Link>
      </h3>

      <p>{post.body}</p>

      <Link to={`/posts/${post.id}`}>Read More</Link>
    </div>
  );
}

export default PostCard;
