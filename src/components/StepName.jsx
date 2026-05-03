import React, { useState } from 'react';

const StepName = ({ onNext, setName }) => {
  const [inputVal, setInputVal] = useState('');
  const [error, setError] = useState(false);

  const handleNext = () => {
    if (inputVal.trim().length === 0) {
      setError(true);
      return;
    }
    setName(inputVal.trim());
    onNext();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleNext();
    }
  };

  return (
    <div className="card">
      <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>What is their name?</h2>
      <p style={{ marginBottom: '30px' }}>Let's make this truly special.</p>
      
      <input 
        type="text" 
        className="input-field" 
        placeholder="Enter name here..." 
        value={inputVal}
        onChange={(e) => {
          setInputVal(e.target.value);
          if (error) setError(false);
        }}
        onKeyDown={handleKeyDown}
        autoFocus
      />
      {error && <p style={{ color: '#ff4d4f', marginBottom: '15px', fontSize: '0.9rem' }}>Please enter a name</p>}
      
      <button className="btn-primary" onClick={handleNext} style={{ width: '100%' }}>
        Generate Magic ✨
      </button>
    </div>
  );
};

export default StepName;
