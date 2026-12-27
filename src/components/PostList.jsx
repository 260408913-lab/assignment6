import Post from "./Post.jsx";

export default function PostList({ posts }) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {posts.map((post) => (
        <Post key={post.id} title={post.title} body={post.body} />
      ))}
    </section>
  );
}