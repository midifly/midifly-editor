import { inject, observer } from 'mobx-react';
import render from '../../service/render.service';
import Canvas from '../util/Canvas';
import './Keyboard.scss';

const Keyboard = ({ appStore }, props) => {
  const width = 140;
  const height = 18 * 128;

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
        draw={render({ width, height })}
        options={{ width, height }}
        onClick={e => {
          const keyPressed = 127 - parseInt(e.y / 18);
          console.log(
            `${keyLabels[keyPressed % 12]}${parseInt(keyPressed / 12) - 1}`
          );
        }}
      />
    </div>
  );
};
export default inject('appStore')(observer(Keyboard));
