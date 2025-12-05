import React from 'react';

export default function SearchBar({ query, onQuery, categories, category, onCategory, onRefresh, loading }) {
  return (
    <div className="searchbar">
      <input value={query} onChange={e => onQuery(e.target.value)} placeholder="Search by title..." />
      <select value={category} onChange={e => onCategory(e.target.value)}>
        <option value="">All categories</option>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <button className="btn" onClick={onRefresh} disabled={loading}>Refresh</button>
    </div>
  );
}
