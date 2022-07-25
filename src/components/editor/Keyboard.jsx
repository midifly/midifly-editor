import { inject, observer } from 'mobx-react';
import { useState } from 'react';
import render from '../../service/render.service';
import Canvas from '../util/Canvas';
import './Keyboard.scss';

const Keyboard = ({ appStore }, props) => {
  const vZoom = props.vZoom || 1;
  const hZoom = props.hZoom || 1;

  const [width, setWidth] = useState(80);
  const height = vZoom * 12 * 128 + 1;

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
    <div className="keyboard">
      <Canvas
        draw={render({ width, height, vZoom, hZoom })}
        options={{ width, height }}
        onClick={e => {
          const keyPressed = 127 - parseInt(e.y / vZoom);
          console.log(
            `${keyLabels[keyPressed % 12]}${parseInt(keyPressed / 12) - 1}`
          );
        }}
      />
    </div>
  );
};

export default inject('appStore')(observer(Keyboard));
