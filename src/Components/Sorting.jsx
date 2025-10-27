import React from "react";

const Sorting = () => {
  return (
    <div className="sort-dropdown-container">
      <select name="sort" id="sort">
        <option value="newest">Sort by: Newest</option>
        <option value="popular">Sort by: Popular</option>
        <option value="rating">Sort by: Rating</option>
      </select>
    </div>
  );
};

export default Sorting;
