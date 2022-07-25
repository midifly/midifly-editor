const render = props => (ctx, frame) => {
  drawKeyboard(props, ctx);
};

const drawKeyboard = (props, ctx) => {
  const keyHeight = props.vZoom + 11;

  ctx.font = `${keyHeight}px sans-serif`;
  ctx.strokeStyle = '#111';

  for (let i = 127; i >= 0; i--) {
    ctx.beginPath();
    ctx.rect(0, (127 - i) * keyHeight, props.width, keyHeight);

    // Alternate between white and black keys
    ctx.fillStyle = [1, 3, 6, 8, 10].includes(i % 12) ? '#111' : '#fff';

    ctx.fill();
    ctx.stroke();
    ctx.closePath();

    // Show C's on octaves
    if (i % 12 === 0) {
      ctx.fillStyle = '#111';
      ctx.fillText(`C${i / 12 - 1}`, 1, (127 - i + 1) * keyHeight - 2);
    }
  }
};

export default render;
