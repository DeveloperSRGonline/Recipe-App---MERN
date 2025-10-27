import React from 'react';
import Accordion from './Accordion';

const FilterSidebar = () => {
  return (
    <aside className="filter-sidebar">
      <div className="filter-group">
        <div className="filter-header">
          <h3>Filter by:</h3>
          <button className="clear-filter">Clear Filter</button>
        </div>
        <div className="filter-option">
          <input type="checkbox" id="contest-winners" />
          <label htmlFor="contest-winners">Contest Winners</label>
        </div>
        <div className="filter-option">
          <input type="checkbox" id="featured" />
          <label htmlFor="featured">Featured</label>
        </div>
        <div className="filter-option">
          <input type="checkbox" id="test-kitchen" defaultChecked />
          <label htmlFor="test-kitchen">Test Kitchen-Approved</label>
        </div>
      </div>
      <Accordion title="Meal">
        <div className="filter-option">
          <input type="checkbox" id="breakfast" />
          <label htmlFor="breakfast">Breakfast</label>
        </div>
        <div className="filter-option">
          <input type="checkbox" id="lunch" />
          <label htmlFor="lunch">Lunch</label>
        </div>
        <div className="filter-option">
          <input type="checkbox" id="dinner" />
          <label htmlFor="dinner">Dinner</label>
        </div>
      </Accordion>
      <Accordion title="Dish Type">
         <div className="filter-option">
          <input type="checkbox" id="appetizer" />
          <label htmlFor="appetizer">Appetizer</label>
        </div>
        <div className="filter-option">
          <input type="checkbox" id="main-course" />
          <label htmlFor="main-course">Main Course</label>
        </div>
        <div className="filter-option">
          <input type="checkbox" id="dessert" />
          <label htmlFor="dessert">Dessert</label>
        </div>
      </Accordion>
    </aside>
  );
};

export default FilterSidebar;