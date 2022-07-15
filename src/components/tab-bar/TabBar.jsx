import './TabBar.scss';
import React from 'react';
import { inject, observer } from 'mobx-react';
import TransportControls from './transport-controls/TransportControls';
import Tab from './Tab';

const TabBar = ({ appStore }) => (
  <div className="tab-bar">
    <TransportControls />
    <div className="tab-scroll">
      {appStore.tabs.map(tab => (
        <Tab
          key={`tab-${tab.title}`}
          tab={tab}
          active={tab === appStore.activeTab}
          onClick={() => appStore.switchTab(tab)}
        />
      ))}
    </div>
  </div>
);
export default inject('appStore')(observer(TabBar));
