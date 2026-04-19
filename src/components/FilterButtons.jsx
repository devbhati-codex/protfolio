function FilterButtons({ setFilter }) {
  return (
    <div style={{ textAlign: "center", marginTop: "10px" }}>
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("React")}>React</button>
      <button onClick={() => setFilter("JavaScript")}>
        JavaScript
      </button>
    </div>
  );
}

export default FilterButtons;