import { useEffect, useState } from "react";
import "./AutocompleteSearchInput.css";

const AutocompleteSearchInput = () => {
  const [results, setResults] = useState([]);
  const [input, setInput] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [cache, setCacheResult] = useState({});

  const fetchRecipesApi = async () => {
    if (cache[input]) {
      setResults(cache[input]);
      return;
    }

    const data = await fetch(`https://dummyjson.com/recipes/search?q=${input}`);
    const json = await data.json();
    setResults(json.recipes);
    setCacheResult((prevData) => ({ ...prevData, [input]: json.recipes }));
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
        onFocus={() => setShowResults(true)}
        onBlur={() => setShowResults(false)}
      ></input>
      {showResults && (
        <div className="result-container">
          {results.length === 0 ? (
            <div className="result-item no-results"> No results found</div>
          ) : (
            results.map((result) => {
              return (
                <div
                  key={result.id}
                  className="result-item"
                  onMouseDown={() => setInput(result.name)}
                >
                  {result.name}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default AutocompleteSearchInput;
