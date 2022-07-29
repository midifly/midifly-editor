import { makeAutoObservable } from 'mobx';
import ProjectPanel from '../components/panel/ProjectPanel';
import Panel from '../model/panel.model';
import { menuConfig } from '../service/menu.service';

export default class ApplicationStore {
  projects = {};
  tabs = [
    { title: 'project', icon: 'file-audio' },
    { title: 'settings', icon: 'align-left' },
    { title: 'song', icon: 'music', modified: true }
  ];
  activeTab = {};
  panels = {
    left: {
      open: null,
      size: {
        width: 240
      },
      panels: [
        new Panel({
          title: 'Projects',
          icon: 'folder-tree',
          component: ProjectPanel
        })
      ]
    }
  };
  keyboard = {
    zoom: 1,
    width: 80
  };
  isPlaying = false;
  fastPlay = false;
  menu = menuConfig;

  constructor() {
    makeAutoObservable(this);
    this.togglePanelOpen('left', this.panels.left.panels[0]);
    this.activeTab = this.tabs[0];
  }

  createProject(opts) {
    this.projects[opts.name] = opts;
  }

  updateMenu(menu) {
    this.menu = menu;
  }

  switchTab(tab) {
    this.activeTab = tab;
  }

  togglePanelOpen(position, panel) {
    this.panels[position].open =
      this.panels[position]?.open?.id === panel.id ? null : panel;
  }

  resizePanel(position, moveEvent) {
    if (position === 'bottom') {
    } else {
      this.panels[position].size.width += moveEvent.movementX;
    }
  }

  resizeKeyboard(moveEvent) {
    this.keyboard.width = Math.max(
      40,
      this.keyboard.width + moveEvent.movementX
    );
  }

  play() {
    this.isPlaying = true;
  }
  playStart() {
    this.isPlaying = true;
  }
  stop() {
    this.isPlaying = false;
    this.fastPlay = false;
  }
  fastForward() {
    this.fastPlay = !this.fastPlay;
  }
}
