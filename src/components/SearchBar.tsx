import "../styles/searchBar.css";
import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <section className="search-container">
      <Search size={42} className="search-icon" />
      <input
        className="search-input"
        type="text"
        placeholder="Search GitHub username..."
      />
      <button className="search-button">Search</button>
    </section>
  );
};

export default SearchBar;
