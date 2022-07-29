import classNames from 'classnames';
import { inject, observer } from 'mobx-react';
import React from 'react';
import './Editor.scss';

const Editor = ({ appStore, ...props }) => {
  const zoom = appStore.keyboard.zoom;
  const keyHeight = zoom + 12 - 1;
  const width = 2000;
  const height = keyHeight * 128 + 1;
  const hZoom = 1;
  const gridBase = 4 * 4 * 6;

  const lastMeasure = {
    n: 1,
    bpm: 4,
    beat: 4,
    grid: 4,
    offset: 0,
    gridHeight: height
  };

  const renderMeasure = props => {
    const {
      n,
      bpm,
      beat,
      grid,
      offset,
      gridHeight,
      skip = false,
      showGrid = true,
      showNum = false
    } = { ...lastMeasure, ...props };

    // Set next measure offset
    const mOffset = offset + hZoom * gridBase * (bpm / beat);

    // Increment lastMeasure values to prepare for the next one
    if (!skip) {
      lastMeasure.offset = mOffset;
      lastMeasure.n++;
    }

    return (
      <g>
        <line
          className="m-line"
          x1={mOffset}
          y1={0}
          x2={mOffset}
          y2={gridHeight}
          stroke="black"
          strokeWidth={2}
        />

        {showNum ? (
          <text x={offset + 1} y={18} fill="black">
            {n}
          </text>
        ) : null}

        {[...Array(bpm)].map((x, i) => {
          // Beat offset
          const bOffset = offset + hZoom * (gridBase / beat) * i;
          return (
            <React.Fragment key={`mb-${n}-${i}`}>
              {i > 0 ? (
                <line
                  className="b-line"
                  x1={bOffset}
                  y1={0}
                  x2={bOffset}
                  y2={gridHeight}
                  stroke="black"
                  strokeWidth={1}
                />
              ) : null}
              {showGrid &&
                [...Array(grid - 1)].map((x, j) => {
                  // Grid offset
                  const gOffset =
                    bOffset + hZoom * (gridBase / (beat * grid)) * (j + 1);
                  return (
                    <line
                      key={`mg-${n}-${i}-${j}`}
                      x1={gOffset}
                      y1={0}
                      x2={gOffset}
                      y2={gridHeight}
                      stroke="#0004"
                      strokeWidth={1}
                    />
                  );
                })}
            </React.Fragment>
          );
        })}
      </g>
    );
  };

  return (
    <div className="editor">
      <div className="header">
        <svg
          viewBox={`0.5 0.5 ${width} 36`}
          width={width}
          height={36}
          xmlns="http://www.w3.org/2000/svg"
        >
          {renderMeasure({ showGrid: false, showNum: true })}
          {renderMeasure({ bpm: 2, showGrid: false, showNum: true })}
          {renderMeasure({ bpm: 4, grid: 3, showGrid: false, showNum: true })}
          {renderMeasure({ bpm: 9, grid: 4, showGrid: false, showNum: true })}
        </svg>
      </div>
      {(() => {
        lastMeasure.offset = 0;
        return null;
      })()}
      <svg
        viewBox={`0.5 0.5 ${width} ${height}`}
        width={width}
        height={height}
        xmlns="http://www.w3.org/2000/svg"
      >
        {[...Array(128)].map((x, i) => {
          const key = 127 - i;

          return (
            <g key={`row-${key}`}>
              <rect
                width={width}
                height={keyHeight}
                x={0}
                y={(127 - key) * keyHeight + 1}
                className={classNames(
                  'row',
                  [1, 3, 6, 8, 10].includes(key % 12) ? 'black' : 'white'
                )}
              />
            </g>
          );
        })}
        {renderMeasure()}
        {renderMeasure({ bpm: 2 })}
        {renderMeasure({ bpm: 4, grid: 3 })}
        {renderMeasure({ bpm: 9, grid: 4 })}
      </svg>
    </div>
  );
};

export default inject('appStore')(observer(Editor));
