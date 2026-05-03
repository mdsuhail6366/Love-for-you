import React, { useState } from 'react';
import { Download, Image as ImageIcon, Copy, RefreshCw } from 'lucide-react';
import { downloadAsText, downloadAsImage } from '../utils/exportUtils';
import { generatePoem } from '../utils/poemGenerator';

const StepResult = ({ data, onRestart }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  
  const poemLines = generatePoem(data.language, data.gender, data.name);

  const handleDownloadImage = async () => {
    setIsDownloading(true);
    await downloadAsImage('poem-card', data.name);
    setIsDownloading(false);
  };

  const handleCopy = () => {
    const text = `A Special Poem for ${data.name}\n\n${poemLines.join('\n')}`;
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', maxWidth: '500px', zIndex: 10 }}>
      
      {/* The Card to be exported as Image */}
      <div id="poem-card" className="card" style={{ padding: '50px 30px', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative elements for the card export */}
        <div style={{ position: 'absolute', top: '-20px', left: '-20px', fontSize: '4rem', opacity: 0.1 }}>🌸</div>
        <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', fontSize: '4rem', opacity: 0.1 }}>❤️</div>
        
        <h2 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>For {data.name}</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
          {poemLines.map((line, idx) => (
            <p key={idx} style={{ 
              fontSize: '1.2rem', 
              fontFamily: 'var(--font-body)', 
              fontStyle: 'italic',
              color: 'var(--color-text)',
              lineHeight: '1.6'
            }}>
              {line}
            </p>
          ))}
        </div>
        
        <p style={{ fontSize: '0.9rem', color: 'var(--color-primary)', marginTop: '20px' }}>
          Made with Love
        </p>
      </div>

      {/* Action Buttons (Not included in the image export) */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
        <button className="btn-primary" onClick={handleDownloadImage} disabled={isDownloading} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', fontSize: '0.95rem' }}>
          <ImageIcon size={18} /> {isDownloading ? 'Saving...' : 'Save Image'}
        </button>
        
        <button className="btn-outline" onClick={() => downloadAsText(poemLines, data.name)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', fontSize: '0.95rem', background: '#fff' }}>
          <Download size={18} /> Save Text
        </button>

        <button className="btn-outline" onClick={handleCopy} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', fontSize: '0.95rem', background: '#fff' }}>
          <Copy size={18} /> Copy
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
        <button onClick={onRestart} style={{ background: 'none', border: 'none', color: 'var(--color-text)', display: 'flex', alignItems: 'center', gap: '5px', opacity: 0.7, cursor: 'pointer' }}>
          <RefreshCw size={16} /> Create Another
        </button>
      </div>

    </div>
  );
};

export default StepResult;
