export default class Panel {
  id;
  title;
  position;
  icon;
  open;
  component;

  constructor(args) {
    Object.assign(this, args);

    if (!args.id) {
      this.id = args.title.replace(/[^\w]+/g, '-').toLowerCase();
    }
  }
}
