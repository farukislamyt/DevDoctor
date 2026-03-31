
const plugins = [];

export function registerPlugin(fn) {
  plugins.push(fn);
}

export function runPlugins(context) {
  return plugins.map(p => p(context));
}
