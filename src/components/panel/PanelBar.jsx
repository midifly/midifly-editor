import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { inject, observer } from 'mobx-react';
import React from 'react';
import './PanelBar.scss';

const PanelBar = ({ appStore, position }) => {
  const panelBarStore = appStore.panels[position];
  const openPanel = panelBarStore?.open;
  const OpenPanel = openPanel?.component;

  return (
    <>
      <div className={classNames('panel-bar', `position-${position}`)}>
        {panelBarStore?.panels.length
          ? panelBarStore.panels.map(p => {
              const id = `panel-${p.id}`;

              return (
                <div
                  key={id}
                  className={classNames('panel-btn', {
                    active: p.id === openPanel?.id
                  })}
                  // data-tip={p.title}
                  // data-place="right"
                  onClick={() => appStore.togglePanelOpen(position, p)}
                >
                  <FontAwesomeIcon icon={p.icon} />
                </div>
              );
            })
          : null}
      </div>
      {OpenPanel ? <OpenPanel panel={openPanel} position={position} /> : null}
    </>
  );
};

export default inject('appStore')(observer(PanelBar));
