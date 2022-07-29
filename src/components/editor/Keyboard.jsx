import classNames from 'classnames';
import { inject, observer } from 'mobx-react';
import { useRef, useState } from 'react';
import { DraggableCore } from 'react-draggable';
import './Keyboard.scss';

const Keyboard = ({ appStore, ...props }) => {
  const zoom = appStore.keyboard.zoom;
  const keyHeight = zoom + 12 - 1;
  const width = appStore.keyboard.width;
  const height = keyHeight * 128 + 1;

  const [dragging, setDragging] = useState(false);
  const handle = useRef(null);

  const keyLabels = [
    'C',
    'C#',
    'D',
    'D#',
    'E',
    'F',
    'F#',
    'G',
    'G#',
    'A',
    'A#',
    'B'
  ];

  return (
    <DraggableCore
      nodeRef={handle}
      onDrag={e => {
        setDragging(true);
        appStore.resizeKeyboard(e);
      }}
      onStop={() => setDragging(false)}
    >
      <div className="keyboard" style={{ width: appStore.keyboard.width }}>
        <div className="controls">Stuff</div>
        <svg
          viewBox={`0.5 0.5 ${width} ${height}`}
          width={width}
          height={height}
          xmlns="http://www.w3.org/2000/svg"
        >
          {[...Array(128)].map((x, i) => {
            const key = 127 - i;

            return (
              <g
                key={`key-${key}`}
                onClick={() =>
                  console.log({
                    key,
                    letter: `${keyLabels[key % 12]}${parseInt(key / 12) - 1}`
                  })
                }
              >
                <rect
                  width={width}
                  height={keyHeight}
                  x={0}
                  y={(127 - key) * keyHeight + 1}
                  className={classNames(
                    'key',
                    [1, 3, 6, 8, 10].includes(key % 12) ? 'black' : 'white'
                  )}
                />
                {key % 12 === 0 ? (
                  <text
                    x={1}
                    y={(127 - key) * keyHeight + 1}
                    fontSize={keyHeight}
                  >
                    {`C${key / 12 - 1}`}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        <div ref={handle} className={classNames('handle', { dragging })} />
      </div>
    </DraggableCore>
  );
};

export default inject('appStore')(observer(Keyboard));
