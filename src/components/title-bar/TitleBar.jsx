import './TitleBar.scss';
import React from 'react';
import { inject, observer } from 'mobx-react';
import MainMenu from './main-menu/MainMenu';
import WindowControls from './window-controls/WindowControls';
import { useEffect } from 'react';
import classNames from 'classnames';

const neu = window.Neutralino;

const TitleBar = ({ appStore, ...props }) => {
  useEffect(() => {
    neu.window.setDraggableRegion('title-dragger').catch(() => {});
  }, []);

  return (
    <div className={classNames('title-bar', props.className)}>
      <div className="logo" />
      <MainMenu />
      <div
        className="title"
        id="title-dragger"
        onDoubleClick={async () =>
          (await neu.window.isMaximized())
            ? await neu.window.unmaximize()
            : await neu.window.maximize()
        }
      >
        <span>
          {appStore.activeSong ? `${appStore.activeSong.name} - ` : ''}
          MidiFly
        </span>
      </div>
      <WindowControls />
    </div>
  );
};

export default inject('appStore')(observer(TitleBar));
