export const initialPostsState = {
  posts: [],
  loading: false,
  error: null,
};

export function postsReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null,
      };
    case "FETCH_SUCCESS":
      return {
        ...state,
        posts: Array.isArray(action.payload) ? action.payload : [],
        loading: false,
        error: null,
      };
    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload || "Failed to load posts.",
      };
    default:
      return state;
  }
}