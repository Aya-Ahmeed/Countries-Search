import "./App.css";

function SearchAndFilter({ setSearch, setRegion }) {
  return (
    <div className="search-filter">
      <div className="search">
        <input
          type="search"
          placeholder="Search for a country..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter">
        <select onChange={(e) => setRegion(e.target.value)}>
          <option value="">Filter by Region</option>
          <option value="Africa">Africa</option>
          <option value="Americas">America</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </div>
  );
}
export default SearchAndFilter;