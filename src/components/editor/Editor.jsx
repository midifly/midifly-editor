import { inject, observer } from 'mobx-react';
import render from '../../service/render.service';
import Canvas from '../util/Canvas';
import './Editor.scss';

const Keyboard = ({ appStore }, props) => {
  const vZoom = props.vZoom || 1;
  const hZoom = props.hZoom || 1;

  const width = 2000;
  const height = vZoom * 12 * 128 + 1;

  return (
    <div className="editor">
      <Canvas
        draw={render({ width, height, vZoom, hZoom })}
        options={{ width, height }}
        onClick={e => {}}
      />
    </div>
  );
};

export default inject('appStore')(observer(Keyboard));
