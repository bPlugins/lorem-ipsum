# ShortCut and Dummy Text Generator

A WordPress block that turns Emmet like abbreviations into core blocks filled with dummy text. Type `ul>li*3>lorem4`, press Tab or Enter, and get a list with three items.

On WordPress.org: [bplugins-lorem-generator](https://wordpress.org/plugins/bplugins-lorem-generator/). The full syntax is in [readme.txt](readme.txt).

## Build

With Node.js 22:

```sh
npm ci
npm run build       # writes build/ and, when WP-CLI is installed, languages/bplugins-lorem-generator.pot
npm run i18n        # writes only the .pot file, from the files in build/
npm run plugin-zip  # writes bplugins-lorem-generator.zip, without the files in .distignore
```

`npm start` rebuilds while you work. Never edit files in `build/` by hand: change `src/`, build, and commit `src/`, `build/` and `languages/`.

## Release

1. Set the new version in `bplugins-lorem-generator.php`, `readme.txt` (Stable tag, changelog and the Source Code link), `src/block.json` and `package.json`.
2. Run `npm install --package-lock-only` and `npm run build`, then commit.
3. Push to `main`. GitHub Actions runs the checks, reads the version from `bplugins-lorem-generator.php` and does the rest:
   - The version is new: it makes the tag and the release, with the zip.
   - The version already has a release: it builds the zip again, replaces it and moves the tag to the pushed commit.
   - The version is already on WordPress.org: it changes nothing. Set a new version first.
4. Upload the content of that zip to WordPress.org SVN: `trunk` and a new `tags/<version>`.

Don't make or move tags by hand, and never change a folder in SVN `tags/` after it is created. After the upload to WordPress.org every change, also in the readme, goes out as a new version. Don't commit to SVN when nothing changed.

The block name `b-blocks/bplugins-lorem-generator` is saved in posts. Don't change it.

## License

GPL-3.0-or-later, see [LICENSE](LICENSE).
