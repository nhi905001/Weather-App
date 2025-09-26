import React, { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput(""); // Xóa input sau khi tìm kiếm
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nhập tên thành phố (ví dụ: Hanoi)"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Tìm kiếm</button>
    </form>
  );
}

export default SearchBar;
