import { inject, observer } from 'mobx-react';
import Panel from './Panel';
import './ProjectPanel.scss';

const ProjectPanel = ({ appStore, panel, position }) => {
  return (
    <Panel panel={panel} position={position}>
      stuffs
    </Panel>
  );
};

export default inject('appStore')(observer(ProjectPanel));
