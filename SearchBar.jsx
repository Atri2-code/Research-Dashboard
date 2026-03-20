import React from 'react';

export default function SearchBar({ query, onChange }) {
  return (
    <div className="search-bar">
      <label className="filter-label">Search</label>
      <div className="search-input-wrap">
        <span className="search-icon">⌕</span>
        <input
          type="text"
          className="search-input"
          placeholder="Title or author..."
          value={query}
          onChange={e => onChange(e.target.value)}
        />
        {query && (
          <button className="clear-btn" onClick={() => onChange('')}>✕</button>
        )}
      </div>
    </div>
  );
}
