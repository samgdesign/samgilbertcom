module.exports = () => ({
  plugins: {
    "postcss-import": {},
    "postcss-nested": {},
    "postcss-preset-env": {},
    "postcss-color-function": {},
    "postcss-url": { url: "inline" },
    "postcss-utilities": {},
    cssnano: {}
  }
});
