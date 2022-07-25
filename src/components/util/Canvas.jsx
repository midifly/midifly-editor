import { useEffect, useRef } from 'react';

const unwrapMouseEvents = ({
  onClick,
  onDoubleClick,
  onMouseDown,
  onMouseUp,
  onMouseMove,
  onMouseOver,
  onMouseOut,
  onMouseEnter,
  onMouseLeave,
  onScroll,
  onContextMenu
}) => ({
  onClick,
  onDoubleClick,
  onMouseDown,
  onMouseUp,
  onMouseMove,
  onMouseOver,
  onMouseOut,
  onMouseEnter,
  onMouseLeave,
  onScroll,
  onContextMenu
});

/**
 * Resize a canvas
 *
 * @param {canvas} canvas
 * @param {object} options
 * @returns true if a resize occurred (height/width changed), otherwise false
 */
const resizeCanvas = (canvas, options = {}) => {
  // Get height and width, defaulting to canvas bounding client
  const getBound = bound =>
    options[bound] !== undefined && options[bound] >= 0
      ? options[bound]
      : canvas.getBoundingClientRect()[bound];
  const width = getBound('width');
  const height = getBound('height');

  // Change canvas, if necessary
  if (canvas.width !== width || canvas.height !== height) {
    const { devicePixelRatio: ratio = 1 } = window;
    const context = canvas.getContext('2d');
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.scale(ratio, ratio);
    return true;
  }
  return false;
};

/**
 * The canvas
 *
 * @param {object} props
 * @returns
 */
const Canvas = props => {
  const { draw, options, ...rest } = props;

  const canvasRef = useCanvas(draw, options);

  // Wrap all supplied events in helper func to get x/y relative to canvas
  const events = (events =>
    Object.keys(events)
      .filter(e => events[e] !== undefined)
      .reduce((o, e) => {
        return {
          ...o,
          [e]: evt => {
            const rect = canvasRef.current.getBoundingClientRect();
            const x = evt.clientX - rect.left;
            const y = evt.clientY - rect.top;
            events[e]({ ...evt, x, y });
          }
        };
      }, {}))(unwrapMouseEvents(rest));

  return <canvas ref={canvasRef} {...rest} {...events} />;
};

/**
 *
 * @param {func} draw
 * @param {object} options
 * @returns
 */
const useCanvas = (draw, options = {}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext(options.context || '2d');
    let frameCount = 0;
    let animationFrameId;

    const render = () => {
      // Pre-draw
      context.save();
      resizeCanvas(canvas, options);
      const { width, height } = context.canvas;
      context.clearRect(0, 0, width, height);
      options.beforeDraw && options.beforeDraw(context, canvas);

      // Draw
      context.translate(0, 0.25);
      draw(context, frameCount);
      if (options.isAnimated) {
        animationFrameId = window.requestAnimationFrame(render);
      }

      // Post-draw
      frameCount++;
      context.restore();
      options.afterDraw && options.afterDraw(context, canvas);
    };

    render();

    return () => {
      if (options.isAnimated) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [draw, options]);
  return canvasRef;
};

export default Canvas;
export { useCanvas };
