import React from 'react';
import CascadingDropdown from './CascadingDropdown';

function App() {
  return (
    <div className="container">
      <h1>Cascading Dropdown</h1>
      <p>Select a country, then a state, then a city.</p>
      <CascadingDropdown />
    </div>
  );
}

export default App;
