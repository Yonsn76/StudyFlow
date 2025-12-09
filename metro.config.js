const { withNativeWind } = require("nativewind/metro");

const config = require("expo/metro-config");

module.exports = withNativeWind(config.getDefaultConfig(__dirname), {
  input: "./global.css",
});
