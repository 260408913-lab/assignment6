export default function Post({ title, body }) {
  return (
    <article style={{ border: "1px solid #cbd5e1", padding: "12px", borderRadius: "6px" }}>
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}