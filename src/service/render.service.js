const render = props => (ctx, frame) => {
  drawKeyboard(props, ctx);
};

const drawKeyboard = (props, ctx) => {
  const keyHeight = props.height / 128;

  ctx.font = '16px sans-serif';
  ctx.fillStyle = '#111';
  ctx.strokeStyle = '#111';

  for (let i = 127; i >= 0; i--) {
    // Alternate between white and black keys
    [1, 3, 6, 8, 10].includes(i % 12)
      ? ctx.fillRect(0, (127 - i) * keyHeight, props.width, keyHeight)
      : ctx.strokeRect(0, (127 - i) * keyHeight, props.width, keyHeight);

    // Show C's on octave
    if (i % 12 === 0) {
      ctx.fillText(`C${i / 12 - 1}`, 1, (127 - i + 1) * keyHeight - 3);
    }
  }
};

export default render;
