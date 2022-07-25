import { library } from '@fortawesome/fontawesome-svg-core';
import { faSquare } from '@fortawesome/free-regular-svg-icons';
import {
  faAlignLeft,
  faEject,
  faEllipsis,
  faFileAudio,
  faFolderTree,
  faForward,
  faMinus,
  faMusic,
  faPlay,
  faStop,
  faXmark
} from '@fortawesome/free-solid-svg-icons';
import classNames from 'classnames';
import { Provider } from 'mobx-react';
import React, { useEffect, useState } from 'react';
import ReactTooltip from 'react-tooltip';
import './App.scss';
import Editor from './components/editor/Editor';
import Keyboard from './components/editor/Keyboard';
import PanelBar from './components/panel/PanelBar';
import TabBar from './components/tab-bar/TabBar';
import TitleBar from './components/title-bar/TitleBar';
import { handle } from './service/hotkey.service';
import ApplicationStore from './store/app.store';

const appStore = new ApplicationStore();

library.add(
  // Solid icons
  faAlignLeft,
  faEject,
  faEllipsis,
  faFileAudio,
  faFolderTree,
  faForward,
  faMinus,
  faMusic,
  faPlay,
  faStop,
  faXmark,

  // Regular icons
  faSquare
);

const neu = window.Neutralino;

function App() {
  useEffect(() => {
    (async () => {
      neu.window.setSize({ resizable: true });
    })();

    document.addEventListener('keydown', e => handle(e, appStore));

    // Neutralino events
    neu.events.on('windowBlur', () => setBlur(true));
    neu.events.on('windowFocus', () => setBlur(false));
  }, []);

  const [blur, setBlur] = useState(false);

  return (
    <div className="midifly">
      <Provider {...{ appStore }}>
        <TitleBar className={classNames({ blur })} />
        <div className="body">
          <PanelBar position="left" />
          <div className="content-wrapper">
            <div className="main-content">
              <TabBar />
              <div className="editor-wrapper">
                <div className="scroll-wrapper">
                  <Keyboard />
                  <Editor />
                </div>
              </div>
              <PanelBar position="right" />
            </div>
            <PanelBar position="bottom" />
          </div>
        </div>
        <footer>Hah, footer</footer>
        <ReactTooltip effect="solid" />
      </Provider>
    </div>
  );
}

export default App;
