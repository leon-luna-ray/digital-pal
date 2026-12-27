import React from 'react';
import useDarkMode from '../hooks/useDarkMode';

const DarkModeBtn = () => {
  const [darkMode, setDarkMode] = useDarkMode();

  return (
    <button
      type='button'
      className='dark-mode-btn'
      aria-label={darkMode ? 'Light mode' : 'Dark mode'}
      onClick={() => setDarkMode(!darkMode)}
      style={{
        background: darkMode ? '#333' : '#fff',
        color: darkMode ? 'white' : 'black',
      }}
    >
      {darkMode ? 'Light ⬜️' : 'Dark ⬛️'}
    </button>
  );
};

export default DarkModeBtn;
