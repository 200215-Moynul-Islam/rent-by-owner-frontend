import { useEffect, useRef, useState } from "react";

import { autocompleteDestinations } from "../../api/destination.service";

import "./SearchBar.css";

function SearchBar({ onSearch, onDestinationSelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef(null);
  const skipAutocompleteRef = useRef(false);

  useEffect(() => {
    if (skipAutocompleteRef.current) {
      skipAutocompleteRef.current = false;
      return;
    }

    const value = query.trim();

    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await autocompleteDestinations(value);

        setSuggestions(response.data ?? response);
      } catch (error) {
        console.error("Autocomplete failed:", error);

        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  function handleSubmit(event) {
    event.preventDefault();

    const value = query.trim();

    if (!value) {
      return;
    }

    setSuggestions([]);

    inputRef.current?.blur();

    onSearch(value);
  }

  function handleSuggestionSelect(destination) {
    const selectedValue = `${destination.city}, ${destination.country}`;

    skipAutocompleteRef.current = true;

    setQuery(selectedValue);
    setSuggestions([]);

    inputRef.current?.blur();

    onDestinationSelect(destination);
  }

  return (
    <div className="search-bar-wrapper">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          value={query}
          placeholder="Search a city or destination..."
          onChange={(event) => {
            skipAutocompleteRef.current = false;
            setQuery(event.target.value);
          }}
        />

        <button type="submit">Search</button>
      </form>

      {loading && <div className="autocomplete-loading">Searching...</div>}

      {!loading && suggestions.length > 0 && (
        <div className="autocomplete">
          {suggestions.map((destination) => (
            <button
              key={destination.id}
              type="button"
              className="autocomplete-item"
              onMouseDown={(event) => {
                event.preventDefault();

                handleSuggestionSelect(destination);
              }}
            >
              <strong>{destination.city}</strong>

              <span>{destination.country}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
