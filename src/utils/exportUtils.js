import * as htmlToImage from 'html-to-image';

export const downloadAsText = (poemLines, name) => {
  const textContent = `A Poem for ${name}\n\n${poemLines.join('\n')}\n\n- Created with Love`;
  const blob = new Blob([textContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `Poem_for_${name.replace(/\s+/g, '_')}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const downloadAsImage = async (elementId, name) => {
  const node = document.getElementById(elementId);
  if (!node) return;

  try {
    const dataUrl = await htmlToImage.toPng(node, {
      quality: 0.95,
      backgroundColor: '#ffffff'
    });
    
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `Poem_for_${name.replace(/\s+/g, '_')}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (error) {
    console.error('Error generating image:', error);
    alert('Oops! Could not generate the image. Please try again.');
  }
};
