const neu = window.Neutralino;

const menuConfig = [
  {
    name: '_File',
    menu: [
      {
        name: '_New Project...',
        hotkey: { ctrl: true, key: 'N' },
        handler: () => console.log('new proj!')
      },
      {
        name: 'New _Window',
        hotkey: { ctrl: true, shift: true, key: 'N' },
        handler: () => console.log('new window!')
      },
      '-',
      {
        name: '_Open File...',
        hotkey: { ctrl: true, key: 'O' },
        handler: async (e, appStore) => {
          const file = await neu.os.showOpenDialog('Open MIDI File', {
            filters: [{ name: 'MIDI Files', extensions: ['mid', 'midi'] }]
          });
          console.log(file);
        }
      },
      '-',
      {
        name: '_Save',
        hotkey: { ctrl: true, key: 'S' },
        handler: () => console.log('save!')
      },
      {
        name: 'Save _As...',
        hotkey: { ctrl: true, shift: true, key: 'S' },
        handler: () => console.log('save as!')
      },
      {
        name: 'Save A_ll',
        hotkey: { ctrl: true, shift: true, alt: true, key: 'S' },
        handler: () => console.log('save all!')
      },
      '-',
      {
        name: '_Preferences',
        handler: () => console.log('preferences!')
      },
      '-',
      {
        name: 'E_xit',
        handler: () => neu.app.exit()
      }
    ]
  },
  {
    name: '_Edit',
    menu: [
      {
        name: '_Undo',
        hotkey: { ctrl: true, key: 'Z' },
        disabled: true,
        handler: () => console.log('undo!')
      },
      {
        name: '_Redo',
        hotkey: { ctrl: true, shift: true, key: 'Z' },
        disabled: true,
        handler: () => console.log('redo!')
      },
      '-',
      {
        name: 'Cu_t',
        hotkey: { ctrl: true, key: 'X' },
        handler: () => console.log('cut!')
      },
      {
        name: '_Copy',
        hotkey: { ctrl: true, key: 'C' },
        handler: () => console.log('copy!')
      },
      {
        name: '_Paste',
        hotkey: { ctrl: true, key: 'V' },
        handler: () => console.log('paste!')
      }
    ]
  }
];

export { menuConfig };
