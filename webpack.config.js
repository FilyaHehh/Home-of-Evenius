const path = require("path");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = {
  mode: "development",
  entry: "./src/index.jsx",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "js/bundle.js",
    clean: true
  },
  resolve: { extensions: [".js", ".jsx"] },
  module: {
    rules: [{
      test: /\.(js|jsx)$/,
      exclude: /node_modules/,
      use: "babel-loader"
    }]
  },
  plugins: [
    new CopyWebpackPlugin({
      patterns: [
        { from: "*.html", to: "[name][ext]" },
        { from: "css", to: "css" },
        { from: "img", to: "img" },
        { from: "fonts", to: "fonts" }
      ]
    })
  ],
  devServer: {
    static: { directory: path.join(__dirname, "dist") },
    port: 8080,
    open: true,
    hot: true
  }
};
