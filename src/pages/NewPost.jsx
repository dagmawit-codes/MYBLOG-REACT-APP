import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewPost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "" || body.trim() === "") {
      setError("Please fill in all fields.");
      return;
    }

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify({
        title: title,
        body: body,
        userId: 1,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then(() => {
        alert("Post created successfully!");
        navigate("/");
      })
      .catch(() => {
        setError("Something went wrong. Please try again.");
      });
  }

  return (
    <div className="new-post">
      <h1>Create New Post</h1>

      <form onSubmit={handleSubmit}>
        <label>Post Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter post title"
        />

        <label>Post Content</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your post here"
        />

        {error && <p>{error}</p>}

        <button type="submit">Publish Post</button>
      </form>
    </div>
  );
}

export default NewPost;
