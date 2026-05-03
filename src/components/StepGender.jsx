import React from 'react';

const StepGender = ({ onNext, setGender }) => {
  const handleSelect = (g) => {
    setGender(g);
    onNext();
  };

  return (
    <div className="card">
      <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Who is this for?</h2>
      <p style={{ marginBottom: '30px' }}>To customize the emotions perfectly.</p>
      
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
        <button 
          className="btn-outline" 
          style={{ padding: '15px 40px', fontSize: '1.2rem' }}
          onClick={() => handleSelect('Male')}
        >
          Him 👨
        </button>
        <button 
          className="btn-outline" 
          style={{ padding: '15px 40px', fontSize: '1.2rem' }}
          onClick={() => handleSelect('Female')}
        >
          Her 👩
        </button>
      </div>
    </div>
  );
};

export default StepGender;
