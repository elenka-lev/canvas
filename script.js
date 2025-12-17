const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
const pointer = { x: 0, y: 0 };
const multiplier = 4;

document.body.append(canvas);
canvas.width = innerWidth * multiplier;
canvas.height = innerHeight * multiplier;

ctx.lineWidth = multiplier;


window.addEventListener('resize', () => {
  canvas.width = innerWidth * multiplier;
  canvas.height = innerHeight * multiplier;
});

canvas.addEventListener('mousedown', (event) => {
  pointer.x = event.clientX * multiplier;
  pointer.y = event.clientY * multiplier;
  canvas.addEventListener('mousemove', handleDraw);
});

canvas.addEventListener('mouseup', () => {
  canvas.removeEventListener('mousemove', handleDraw);
});

function handleDraw(event) {
  const x = event.clientX * multiplier;
  const y = event.clientY * multiplier;
  ctx.beginPath();
  ctx.moveTo(pointer.x, pointer.y);
  // ctx.fillRect(x, y, 1, 1);
  ctx.lineTo(x, y);
  ctx.stroke();
  pointer.x = x;
  pointer.y = y;
}



