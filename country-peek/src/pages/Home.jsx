import { useState } from "react";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [query, setQuery] = useState("");

  return (
    <div className="home">
      <SearchBar query={query} onQueryChange={setQuery} />

      <p className="home__placeholder">
        Start searching to explore countries.
      </p>
    </div>
  );
}