import './Tab.scss';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';

const Tab = ({ tab, active, onClick }) => {
  return (
    <div className={classNames('tab', { active })} onClick={onClick}>
      <div className="icon">
        <FontAwesomeIcon icon={tab.icon} fixedWidth />
      </div>
      <div className="title">{tab.title}</div>
      <button className={classNames('close', { modified: tab.modified })}>
        <FontAwesomeIcon icon="xmark" fixedWidth />
      </button>
    </div>
  );
};

export default Tab;
