// Run this once to generate the grain PNG
const canvas = document.createElement('canvas');
canvas.width = 300;
canvas.height = 300;
const ctx = canvas.getContext('2d')!;

// Fill with black
ctx.fillStyle = 'black';
ctx.fillRect(0, 0, canvas.width, canvas.height);

// Add noise
for (let x = 0; x < canvas.width; x++) {
  for (let y = 0; y < canvas.height; y++) {
    const value = Math.random() * 100; // Reduced range for more contrast
    const alpha = Math.random() * 0.6 + 0.2; // More pronounced grain
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.fillRect(x, y, 1, 1);
  }
}

// Download the PNG
const link = document.createElement('a');
link.download = 'grain.png';
link.href = canvas.toDataURL('image/png');
link.click(); 