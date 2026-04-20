import React, { useState } from 'react';
import data from './data';

function CascadingDropdown() {
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');

  const countries = Object.keys(data);
  const states = country ? Object.keys(data[country]) : [];
  const cities = country && state ? data[country][state] : [];

  const handleCountryChange = (e) => {
    setCountry(e.target.value);
    setState('');
    setCity('');
  };

  const handleStateChange = (e) => {
    setState(e.target.value);
    setCity('');
  };

  return (
    <div>
      <div className="form-group">
        <label>Country</label>
        <select value={country} onChange={handleCountryChange}>
          <option value="">-- Select Country --</option>
          {countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>State</label>
        <select value={state} onChange={handleStateChange} disabled={!country}>
          <option value="">-- Select State --</option>
          {states.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>City</label>
        <select value={city} onChange={(e) => setCity(e.target.value)} disabled={!state}>
          <option value="">-- Select City --</option>
          {cities.map((ct) => (
            <option key={ct} value={ct}>{ct}</option>
          ))}
        </select>
      </div>

      {city && (
        <div className="summary">
          You selected: <strong>{city}, {state}, {country}</strong>
        </div>
      )}
    </div>
  );
}

export default CascadingDropdown;
