import { useEffect, useReducer, useState } from "react";
import { fetchPosts } from "./api/postsApi.js";
import { initialPostsState, postsReducer } from "./reducer/postsReducer.js";
import FilterForm from "./components/FilterForm.jsx";
import PostList from "./components/PostList.jsx";

export default function App() {
  const [state, dispatch] = useReducer(postsReducer, initialPostsState);
  const [filterText, setFilterText] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    async function loadPosts() {
      dispatch({ type: "FETCH_START" });
      try {
        const data = await fetchPosts(controller.signal);
        if (!isActive) return;
        dispatch({ type: "FETCH_SUCCESS", payload: data });
      } catch (err) {
        if (!isActive || err.name === "AbortError") return;
        dispatch({ type: "FETCH_ERROR", payload: err.message });
      }
    }

    loadPosts();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, []);

  const normalizedFilter = filterText.trim().toLowerCase();
  const filteredPosts = normalizedFilter
    ? state.posts.filter((post) =>
        post.title.toLowerCase().includes(normalizedFilter)
      )
    : state.posts;

  return (
    <main style={{ maxWidth: "720px", margin: "32px auto", fontFamily: "sans-serif" }}>
      <h1>Post Dashboard</h1>

      <FilterForm filterText={filterText} onFilterChange={setFilterText} />

      {state.loading && <p>Loading posts...</p>}

      {!state.loading && state.error && (
        <p role="alert">Error: {state.error}</p>
      )}

      {!state.loading && !state.error && filteredPosts.length === 0 && (
        <p>No posts found.</p>
      )}

      {!state.loading && !state.error && filteredPosts.length > 0 && (
        <PostList posts={filteredPosts} />
      )}
    </main>
  );
}