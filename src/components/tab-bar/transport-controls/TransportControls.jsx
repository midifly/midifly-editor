import './TransportControls.scss';
import React from 'react';
import { inject, observer } from 'mobx-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';

const TransportControls = ({ appStore }) => {
  const playing = appStore.isPlaying;
  const fast = appStore.fastPlay;
  return (
    <div className="transport-controls">
      <button
        className={playing ? 'stop-action' : 'play-action'}
        onClick={() =>
          appStore.isPlaying ? appStore.stop() : appStore.playStart()
        }
      >
        <FontAwesomeIcon icon={playing ? 'stop' : 'eject'} rotation={90} />
      </button>
      <button
        className={classNames(playing ? 'forward-action' : 'play-action', {
          fast
        })}
        onClick={() =>
          appStore.isPlaying ? appStore.fastForward() : appStore.play()
        }
      >
        <FontAwesomeIcon icon={playing ? 'forward' : 'play'} />
      </button>
      <button
        className="options"
        onClick={() => console.log('This does something someday')}
      >
        <FontAwesomeIcon icon="ellipsis" />
      </button>
    </div>
  );
};

export default inject('appStore')(observer(TransportControls));
