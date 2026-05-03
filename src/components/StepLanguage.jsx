import React from 'react';

const StepLanguage = ({ onNext, setLanguage }) => {
  const languages = ['English', 'Hindi', 'Urdu', 'Bengali'];

  const handleSelect = (lang) => {
    setLanguage(lang);
    onNext();
  };

  return (
    <div className="card">
      <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Choose a Language</h2>
      <p style={{ marginBottom: '30px' }}>In which language does your heart speak?</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {languages.map((lang) => (
          <button 
            key={lang} 
            className="btn-outline" 
            onClick={() => handleSelect(lang)}
          >
            {lang}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StepLanguage;
