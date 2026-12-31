const { existsSync } = require('fs');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

// No list of dependencies (*.asset.php) answers when its address is opened directly.
class GuardAssetFiles {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.compilation.tap('GuardAssetFiles', compilation => {
			compilation.hooks.processAssets.tap({ name: 'GuardAssetFiles', stage: Compilation.PROCESS_ASSETS_STAGE_REPORT }, assets => {
				Object.keys(assets).filter(name => name.endsWith('.asset.php')).forEach(name => {
					compilation.updateAsset(name, source => new sources.RawSource(source.source().toString().replace(/^<\?php (?!if )/, "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ")));
				});
			});
		});
	}
}

module.exports = {
	...defaultConfig,
	plugins: [
		...plugins,
		new GuardAssetFiles(),
		// The release zip has no hidden files, so building from it goes without the lint check
		...(existsSync(`${__dirname}/.eslintrc.js`) ? [new ESLintPlugin()] : [])
	],
	optimization: {}
};
