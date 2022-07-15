const bindings = {};

const toKey = binding =>
  (binding.ctrlKey ? '+' : '') +
  (binding.shiftKey ? '^' : '') +
  (binding.metaKey ? '#' : '') +
  (binding.altKey ? '-' : '') +
  binding.key;

export function register(keyBinding, handler) {
  // Array of keybindings
  if (Array.isArray(keyBinding) && handler === undefined) {
    Object.assign(
      bindings,
      keyBinding.reduce(
        (o, binding) => ({ ...o, [toKey(binding)]: binding.handler }),
        {}
      )
    );
  } else {
    bindings[toKey(keyBinding)] = handler;
  }
}

export function handle(keyEvent, appStore) {
  const handler = bindings[toKey(keyEvent)];
  handler && handler(keyEvent, appStore);
}
