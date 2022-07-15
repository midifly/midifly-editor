import './MainMenu.scss';
import React, { useEffect, useState } from 'react';
import { inject, observer } from 'mobx-react';
import classNames from 'classnames';
import { register } from '../../../service/hotkey.service';
import { useCallback } from 'react';

const neu = window.Neutralino;

/**
 * The main menu uses the _Syntax for hotkeying. When in alt-mode, the next character will be underlined
 * indicating that it can be selected via keyboard
 *
 * @param {string} title menu title
 * @returns
 */
const toTitle = title => {
  if (!title.includes('_')) {
    return title;
  }

  const parts = title.split('_');
  return (
    <>
      {parts[0]}
      <span className="underline">{parts[1][0]}</span>
      {parts[1].slice(1)}
    </>
  );
};

/**
 * Renders the main menu component
 *
 * @returns
 */
const MainMenu = ({ appStore }) => {
  // Manages open/selected state of menus. Format is a 2D array of indices representing menus and submenus.
  // E.g. [[topLevelMenuIndex, selectedIndex], [subMenuIndex, selectedIndex], ...]
  const [menu, switchMenu] = useState([]);
  // State to show/hide underlines in alt mode
  const [underline, showUnderline] = useState(false);
  // Manages if the menu is in alt mode
  const [altMode, setAltMode] = useState(false);
  // Manages if the root menus are highlighted
  // TODO need to find a way to get around the default windows alt menu
  const [highlight, showHighlight] = useState(null);

  // Global handler to close the menu
  const deactivateMenu = useCallback(() => {
    switchMenu([]);
    showHighlight(null);
    showUnderline(false);
  }, []);

  // Handle keyboard actions when the menu is open
  const globalKeyDownHandler = useCallback(
    e => {
      // Alt was pressed
      if (e.key === 'Alt') {
        e.stopPropagation();

        if (!altMode) {
          showUnderline(true);
        }
      }

      if (altMode) {
        // Switch between root menus
        if (e.key === 'ArrowLeft') {
          e.stopPropagation();
          showHighlight(highlight <= 0 ? menu.length - 1 : highlight - 1);
        } else if (e.key === 'ArrowRight') {
          e.stopPropagation();
          showHighlight(highlight >= menu.length - 1 ? 0 : highlight + 1);
        } else {
          showHighlight(null);
        }
      }

      if (menu.length) {
        if (e.key === 'Escape') {
          switchMenu([]);
          showHighlight(null);
          showUnderline(false);
        }

        // Move selection around via keyboard
        if (e.key === 'ArrowLeft') {
          e.stopPropagation();

          // TODO: handle sub-menu

          const c = menu[0][0];
          switchMenu([[c > 0 ? c - 1 : appStore.menu.length - 1, 0]]);
        } else if (e.key === 'ArrowRight') {
          e.stopPropagation();

          // TODO: handle sub-menu

          const c = menu[0][0];
          switchMenu([[c < appStore.menu.length - 1 ? c + 1 : 0, 0]]);
        } else if (e.key === 'ArrowDown') {
          e.stopPropagation();

          // TODO: handle sub-menu

          // Select next viable menu item
          let c = menu[0][1] ?? -1;
          do {
            c = c < appStore.menu[menu[0][0]].menu.length - 1 ? c + 1 : 0;
          } while (
            appStore.menu[menu[0][0]].menu[c] === '-' || // Separator
            appStore.menu[menu[0][0]].menu[c].disabled // Disabled
          );
          switchMenu([[menu[0][0], c]]);
        } else if (e.key === 'ArrowUp') {
          e.stopPropagation();

          // TODO: handle sub-menu

          // Select previous viable menu item
          let c = menu[0][1] ?? appStore.menu[menu[0][0]].menu.length;
          do {
            c = c > 0 ? c - 1 : appStore.menu[menu[0][0]].menu.length - 1;
          } while (
            appStore.menu[menu[0][0]].menu[c] === '-' || // Separator
            appStore.menu[menu[0][0]].menu[c].disabled // Disabled
          );
          switchMenu([[menu[0][0], c]]);
        } else if (e.key === 'Enter' && menu[0][1] !== undefined) {
          e.stopPropagation();
          deactivateMenu();
          appStore.menu[menu[0][0]].menu[menu[0][1]].handler(e, appStore);
        }
      }
    },
    [altMode, highlight, menu, appStore, deactivateMenu]
  );

  // Handle keyups, mostly related to altMode
  const globalKeyUpHandler = useCallback(
    e => {
      if (e.key === 'Alt') {
        e.stopPropagation();
        showHighlight(true);

        if (altMode) {
          setAltMode(false);
          showUnderline(false);
        } else {
          showHighlight(0);
          showUnderline(true);
          setAltMode(true);
        }
      }
    },
    [altMode]
  );

  useEffect(() => {
    // Close menu when clicking anywhere BUT the menu
    document.addEventListener('click', deactivateMenu);

    // Close the menu when the window loses focus
    neu.events.on('windowBlur', deactivateMenu);

    // Keyboard handlers
    document.addEventListener('keydown', globalKeyDownHandler);
    document.addEventListener('keyup', globalKeyUpHandler);

    // Register menu shortcuts (e.g. Alt+F for File)
    appStore.menu
      .filter(item => item.name.includes('_'))
      .forEach((item, i) =>
        register(
          {
            key: item.name.charAt(item.name.indexOf('_') + 1).toLowerCase(),
            altKey: true
          },
          () => switchMenu([[i]])
        )
      );

    // Cleanup listeners
    return () => {
      document.removeEventListener('click', deactivateMenu);
      document.removeEventListener('keydown', globalKeyDownHandler);
      document.removeEventListener('keyup', globalKeyUpHandler);
      neu.events.off('windowBlur', deactivateMenu);
    };
  }, [deactivateMenu, globalKeyDownHandler, globalKeyUpHandler, appStore.menu]);

  return (
    <div className={classNames('main-menu', { underline })}>
      {appStore.menu.map((topMenu, i) => {
        return (
          <div
            key={`menu-${topMenu.name}`}
            className={classNames('top-menu', {
              active: menu.length && menu[0][0] === i,
              highlight: highlight === i
            })}
            onClick={e => {
              // We added a global click event to close the menu if you clicked anything BUT the main menu. This is the BUT.
              e.stopPropagation();

              // Open the menu if not open, otherwise close menu
              switchMenu(menu.length ? [] : [[i]]);
            }}
            onMouseOver={
              // Only switch menus on mouseover if a menu is already open
              () => menu.length && switchMenu([[i]])
            }
          >
            {toTitle(topMenu.name)}
            {
              // Root menu matches
              menu.length && menu[0][0] === i ? (
                <div
                  className="drop-menu"
                  onClick={
                    // Prevent parent click from hiding menu
                    e => e.stopPropagation()
                  }
                  onMouseOut={
                    // Hide active selection on mouse out
                    () => switchMenu([[i]])
                  }
                >
                  {topMenu.menu.map((item, j) =>
                    item === '-' ? (
                      <div key={`sep-${j}`} className="sep" />
                    ) : (
                      <div
                        key={`menu-${topMenu.name}-${item.name}`}
                        className={classNames('menu-item', {
                          active:
                            !item.disabled &&
                            menu.length &&
                            menu[0][0] === i &&
                            menu[0][1] === j,
                          disabled: item.disabled
                        })}
                        onMouseOver={e => {
                          e.stopPropagation();
                          switchMenu([[i, j]]);
                        }}
                        onClick={e => {
                          deactivateMenu();
                          item.handler(e, appStore);
                        }}
                      >
                        <div className="menu-icon" />
                        <div className="menu-label">{toTitle(item.name)}</div>
                        <div className="menu-hotkey">
                          {item.hotkey
                            ? (item.hotkey.ctrl ? 'Ctrl+' : '') +
                              (item.hotkey.shift ? 'Shift+' : '') +
                              (item.hotkey.alt ? 'Alt+' : '') +
                              item.hotkey.key
                            : ''}
                        </div>
                        <div className="menu-submenu" />
                      </div>
                    )
                  )}
                </div>
              ) : null
            }
          </div>
        );
      })}
    </div>
  );
};

export default inject('appStore')(observer(MainMenu));
