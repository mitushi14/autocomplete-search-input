import { useEffect, useState } from "react";
import "./AutocompleteSearchInput.css";

const AutocompleteSearchInput = () => {
  const [results, setResults] = useState([]);
  const [input, setInput] = useState(null);

  const fetchRecipesApi = async () => {
    const data = await fetch(`https://dummyjson.com/recipes/search?q=${input}`);
    const json = await data.json();
    setResults(json.recipes);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRecipesApi();
    }, 500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input]);

  return (
    <div className="main-container">
      <input
        type="text"
        className="autocompleteSearchInput"
        placeholder="search"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      ></input>
      <div className="result-container">
        {results.map((result) => {
          return (
            <div key={result.id} className="result-item">
              {result.name}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AutocompleteSearchInput;
