import React, { useState, useEffect, useRef } from 'react';
import './RecipeFilter.scss';

// SVG for the search icon
const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="search-icon"
  >
    <path
      fillRule="evenodd"
      d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
      clipRule="evenodd"
    />
  </svg>
);

// SVG for the dropdown arrow
const ChevronDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="chevron-icon"
  >
    <path
      fillRule="evenodd"
      d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.06z"
      clipRule="evenodd"
    />
  </svg>
);

// Define our categories
const categories = [
  { label: 'All Categories', value: 'All' },
  { label: 'Main Dish', value: 'main' },
  { label: 'Side Dish', value: 'side' },
  { label: 'Dessert', value: 'dessert' },
  { label: 'Snack', value: 'snack' },
  { label: 'Drink', value: 'drink' },
];

const RecipeFilter = ({ searchTerm, setSearchTerm, category, setCategory }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null); // Ref for the dropdown container

  // Find the full label (e.g., "Main Dish") from the value (e.g., "main")
  const selectedLabel =
    categories.find((c) => c.value === category)?.label || 'All Categories';

  // Click outside to close hook
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    // Add event listener
    document.addEventListener('mousedown', handleClickOutside);
    // Cleanup
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  const handleOptionClick = (value) => {
    setCategory(value); // Set the new category
    setIsOpen(false); // Close the dropdown
  };

  return (
    <div className="filter-container">
      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by title or ingredient..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <SearchIcon />
      </div>

      {/* --- Custom Category Dropdown --- */}
      <div className="custom-select-wrapper" ref={dropdownRef}>
        <div
          className={`custom-select-trigger ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {selectedLabel}
          <ChevronDownIcon />
        </div>

        {isOpen && (
          <div className="custom-select-options">
            {categories.map((option) => (
              <div
                key={option.value}
                className={`custom-option ${
                  option.value === category ? 'selected' : ''
                }`}
                onClick={() => handleOptionClick(option.value)}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
      {/* --- End Custom Dropdown --- */}
    </div>
  );
};

export default RecipeFilter;