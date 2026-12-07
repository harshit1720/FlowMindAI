import { useState } from "react";

function SearchBar({ heading, placeholder, buttonText, onSearch }) {

  const [topic, setTopic] = useState("");

  function handleSearch() {

    if (topic.trim() === "") {
      alert("Please enter a topic!");
      return;
    }

    onSearch(topic);
  }

  return (
    <div className="search-section">

      <h2>{heading}</h2>

      <div className="search-box">

        <input
          type="text"
          placeholder={placeholder}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <button onClick={handleSearch}>
          {buttonText}
        </button>

      </div>

    </div>
  );
}

export default SearchBar;