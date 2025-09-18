import { useState, useEffect } from "react";

export default function SearchBar({ searchTerm, onSearchChange, filters, onFilterChange }) {
  const [inputValue, setInputValue] = useState(searchTerm);

  useEffect(() => {
    setInputValue(searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearchChange(inputValue);
    }, 500);

    return () => clearTimeout(handler);
  }, [inputValue, onSearchChange]);

  return (
    <div className="bg-[var(--secondary-color)] p-4 rounded-xl shadow mb-6">
      <h3 className="text-lg font-semibold mb-3 text-[var(--text-color)]">Search & Filter Players</h3>

      {/* Search */}
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Search by player name"
          className="w-full px-4 py-3 rounded-lg bg-[var(--input-bg)] text-[var(--input-text-color)]  outline-none"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <div className="absolute right-3 top-3 text-[var(--text-color)]">
          🔍
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <select
          value={filters.position}
          onChange={(e) => onFilterChange("position", e.target.value)}
          className="bg-[var(--input-bg)] text-[var(--input-text-color)] border-none px-3 py-2 rounded-lg outline-none"
        >
          <option value="">All Positions</option>
          <option value="FW">Forward</option>
          <option value="MF">Midfielder</option>
          <option value="DF">Defender</option>
          <option value="GK">Goalkeeper</option>
        </select>

        <input
          type="text"
          placeholder="Team"
          value={filters.team}
          onChange={(e) => onFilterChange("team", e.target.value)}
          className="bg-[var(--input-bg)] text-[var(--input-text-color)] border-none px-3 py-2 rounded-lg outline-none"
        />

        <input
          type="number"
          placeholder="Max Age"
          value={filters.age}
          onChange={(e) => onFilterChange("age", e.target.value)}
          className="bg-[var(--input-bg)] text-[var(--input-text-color)] border-none px-3 py-2 rounded-lg outline-none"
        />

        <select
          value={filters.season}
          onChange={(e) => onFilterChange("season", e.target.value)}
          className="bg-[var(--input-bg)] text-[var(--input-text-color)] border-none px-3 py-2 rounded-lg outline-none"
        >
          <option value="2024-2025">2024-2025</option>
          <option value="2023-2024">2023-2024</option>
          <option value="2022-2023">2022-2023</option>
          <option value="2021-2022">2021-2022</option>
          <option value="2020-2021">2020-2021</option>
        </select>

        <input
          type="number"
          placeholder="Min Goals"
          value={filters.goals}
          onChange={(e) => onFilterChange("goals", e.target.value)}
          className="bg-[var(--input-bg)] text-[var(--input-text-color)] border-none px-3 py-2 rounded-lg outline-none"
        />

        <input
          type="number"
          placeholder="Min Assists"
          value={filters.assists}
          onChange={(e) => onFilterChange("assists", e.target.value)}
          className="bg-[var(--input-bg)] text-[var(--input-text-color)] border-none px-3 py-2 rounded-lg outline-none"
        />
      </div>
    </div>
  );
}
