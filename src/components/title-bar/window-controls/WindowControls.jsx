import './WindowControls.scss';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const neu = window.Neutralino;

const WindowControls = () => {
  return (
    <div className="window-controls">
      <button
        className="control-minimize"
        onClick={async () => await neu.window.minimize()}
      >
        <FontAwesomeIcon icon="minus" />
      </button>
      <button
        className="control-max-min"
        onClick={async () =>
          (await neu.window.isMaximized())
            ? await neu.window.unmaximize()
            : await neu.window.maximize()
        }
      >
        <FontAwesomeIcon icon={['far', 'square']} />
      </button>
      <button className="control-close" onClick={() => neu.app.exit()}>
        <FontAwesomeIcon icon="xmark" />
      </button>
    </div>
  );
};

export default WindowControls;
