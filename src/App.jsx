import React, { useState, useEffect } from 'react';
import './index.css';

import StepWelcome from './components/StepWelcome';
import StepLanguage from './components/StepLanguage';
import StepGender from './components/StepGender';
import StepName from './components/StepName';
import StepResult from './components/StepResult';

const App = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    language: 'English',
    gender: 'Female',
    name: ''
  });

  // Handle global click particle effect (flower burst)
  useEffect(() => {
    const handleClick = (e) => {
      if (e.target.tagName === 'BUTTON') {
        createParticle(e.clientX, e.clientY);
      }
    };
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  const createParticle = (x, y) => {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.innerHTML = ['🌸', '🌺', '✨', '💖'][Math.floor(Math.random() * 4)];
    
    // Random directions
    const tx = (Math.random() - 0.5) * 100 + 'px';
    const ty = (Math.random() - 0.5) * 100 + 'px';
    const rot = (Math.random() - 0.5) * 360 + 'deg';
    
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.setProperty('--tx', tx);
    particle.style.setProperty('--ty', ty);
    particle.style.setProperty('--rot', rot);
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
      particle.remove();
    }, 800);
  };

  const updateData = (key, value) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <StepWelcome onNext={() => setStep(2)} />;
      case 2:
        return <StepLanguage onNext={() => setStep(3)} setLanguage={(v) => updateData('language', v)} />;
      case 3:
        return <StepGender onNext={() => setStep(4)} setGender={(v) => updateData('gender', v)} />;
      case 4:
        return <StepName onNext={() => setStep(5)} setName={(v) => updateData('name', v)} />;
      case 5:
        return <StepResult data={data} onRestart={() => { setStep(1); setData({ language: 'English', gender: 'Female', name: '' }); }} />;
      default:
        return <StepWelcome onNext={() => setStep(2)} />;
    }
  };

  // Generate some background hearts once
  const [bgHearts] = useState(() => 
    Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + 'vw',
      animationDuration: (10 + Math.random() * 20) + 's',
      animationDelay: '-' + (Math.random() * 20) + 's',
      fontSize: (1 + Math.random() * 2) + 'rem'
    }))
  );

  return (
    <div className="app-container">
      {/* Background animations */}
      {bgHearts.map(h => (
        <div 
          key={h.id} 
          className="bg-heart"
          style={{
            left: h.left,
            animationDuration: h.animationDuration,
            animationDelay: h.animationDelay,
            fontSize: h.fontSize
          }}
        >
          ❤️
        </div>
      ))}
      <div className="butterfly" style={{ top: '30%', left: '-10%' }}>🦋</div>
      <div className="butterfly" style={{ top: '70%', left: '-20%', animationDelay: '5s', animationDuration: '20s' }}>🦋</div>

      {renderStep()}
    </div>
  );
};

export default App;
