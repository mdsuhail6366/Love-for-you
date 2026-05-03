import React from 'react';
import { Heart } from 'lucide-react';

const StepWelcome = ({ onNext }) => {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
        <Heart size={48} color="var(--color-primary)" fill="var(--color-primary)" />
      </div>
      <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Congratulations! 🎉</h1>
      <p style={{ marginBottom: '30px', fontSize: '1.1rem' }}>
        You've found a special surprise. Ready to receive something beautiful?
      </p>
      <button className="btn-primary" onClick={onNext}>
        Let's Begin ❤️
      </button>
    </div>
  );
};

export default StepWelcome;
