import React,   { useState } from 'react';


function App() {
  const [prefs,setPrefs] = useState({
    subscribed:false,
    role:"student",
    theme:"light"
  });

  const handleCheckbox = (e) => {
    setPrefs((prev) => ({...prev,subscribed:e.target.checked}));
  };

  const handleRadio = (e) => {
    setPrefs((prev) => ({...prev,role:e.target.value}));
  };

  const handleSelect = (e) => {
    setPrefs((prev) => ({...prev,theme:e.target.value}));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Preferences:", prefs);
  };

  return(
    <form onSubmit={handleSubmit} aria-label="Preferences form">
      <label htmlFor='subscribe'>
        <input
        id="subscribe"
        name="subscribed"
        type="checkbox"
        checked={prefs.subscribed}
        onChange={handleCheckbox}
        />
        Subscribe to newsletter
      </label>
      <fieldset>
        <legend>Role</legend>

        <label>
          <input
          type="radio"
          name="role"
          value="instructor"
          checked={prefs.role === "instructor"}
          onChange={handleRadio}/>
          Instructor
        </label>
      </fieldset>

      <label htmlFor='theme'>
        Theme
        <select id="theme" value={prefs.theme} onChange={handleSelect}>
          <option value="light">Light Theme</option>
          <option value="dark">Dark Theme</option>
        </select>
      </label>

      <button type="submit">Save</button>
    </form>
  );
}

export default App;
