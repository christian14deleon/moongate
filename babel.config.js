// babel.config.js
// Minimal Expo Babel config. Just the preset — no extra plugins.
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
  };
};
