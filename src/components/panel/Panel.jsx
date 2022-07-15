import classNames from 'classnames';
import './Panel.scss';
import { DraggableCore } from 'react-draggable';
import { inject, observer } from 'mobx-react';
import { toJS } from 'mobx';
import { useRef, useState } from 'react';

const Panel = ({ appStore, panel, position, className, children }) => {
  const [dragging, setDragging] = useState(false);
  const handle = useRef(null);

  return (
    <DraggableCore
      nodeRef={handle}
      onDrag={e => {
        setDragging(true);
        appStore.resizePanel(position, e);
      }}
      onStop={() => setDragging(false)}
    >
      <div
        className={classNames('panel', className, `position-${position}`)}
        style={toJS(appStore.panels[position]?.size)}
      >
        <h1>{panel.title}</h1>
        <section>
          <div className="scroll-wrapper">{children}</div>
        </section>
        <div ref={handle} className={classNames('handle', { dragging })} />
      </div>
    </DraggableCore>
  );
};

export default inject('appStore')(observer(Panel));
