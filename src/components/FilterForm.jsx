export default function FilterForm({ filterText, onFilterChange }) {
  return (
    <form onSubmit={(e) => e.preventDefault()} style={{ marginBottom: "16px" }}>
      <label htmlFor="titleFilter">Filter by title: </label>
      <input
        id="titleFilter"
        type="text"
        value={filterText}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Type to filter posts..."
      />
    </form>
  );
}