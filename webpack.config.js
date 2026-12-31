const { existsSync } = require('fs');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	plugins: [
		...plugins,
		// The release zip has no hidden files, so building from it goes without the lint check
		...(existsSync(`${__dirname}/.eslintrc.js`) ? [new ESLintPlugin()] : [])
	],
	optimization: {}
};
