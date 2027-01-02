=== ShortCut and Dummy Text Generator ===
Contributors: bplugins, abuhayat, muradwahid
Tags: block, lorem ipsum, dummy content, emmet, content generator
Tested up to: 7.2
Stable tag: 1.1.0
Requires PHP: 7.4
Requires at least: 6.5
Donate link: https://gum.co/wpdonate/
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Build block layouts in seconds: type an Emmet-like abbreviation, press Tab or Enter, and get real blocks filled with lorem ipsum dummy text.

== Description ==

**Stop clicking through the block inserter – scaffold entire Gutenberg layouts with dummy text in a single keystroke.**

### Why ShortCut and Dummy Text Generator?

Building repetitive layouts block by block is slow. **ShortCut and Dummy Text Generator** adds a Gutenberg block that lets you scaffold content at speed: type an abbreviation – just like Emmet in code editors – press **Tab** or **Enter**, and the block instantly expands into proper WordPress core blocks: paragraphs, headings, lists, tables, groups, quotes, and preformatted text.

Write `ul>li*5>lorem6` and get a five-item list with six words of lorem ipsum per item in one keystroke. Need a heading, a paragraph, and a list together? Chain them with commas and generate all three at once.

### Features

- **Emmet-Like Abbreviations:** Expand shorthand like `p>lorem10` into real core blocks with Tab or Enter.
- **Lorem Ipsum on Demand:** `lorem` gives 20 words; append a number (`lorem5`, `lorem50`) for exact word counts.
- **Repeat & Nest:** Use `*N` to repeat elements and `>` to nest them – build lists, tables, and groups instantly.
- **Sibling Blocks:** Separate patterns with commas to create multiple blocks in one go.
- **Real Text Support:** Type your own text after `>` (e.g. `h2>My Title`) instead of lorem ipsum. Commas in your text are fine: `h2>Hello, world` stays one heading.
- **Replace or Insert Mode:** Choose whether the block replaces itself or keeps itself in place for more generating.
- **Unlimited Use:** Add as many instances as you need across any post or page.

### How to Use

1. Add the **Lorem Ipsum Shortcut** block. It works in posts and pages, in the Site Editor, and in block widget areas.
2. Type an abbreviation in the input field.
3. Press **Tab** or **Enter**.
4. The block either **replaces itself** with the generated blocks (default) or **inserts the new blocks after itself** – controlled by the **Replace block on Tab/Enter** toggle in the block.

### Abbreviation Syntax

**Lorem ipsum text**

- `lorem` → 20 words of lorem ipsum
- `lorem5` → 5 words of lorem ipsum

**Single elements**

- `p>lorem10` → Paragraph with 10 lorem words
- `h2>lorem5` → H2 heading with 5 lorem words
- `h1` through `h6` are all supported

**Repeating elements**

Use `*N` to repeat a tag N times:

- `ul>li*3>lorem4` → Unordered list with 3 items, each 4 words
- `ol>li*4>lorem6` → Ordered list with 4 items, each 6 words
- `table>tr*3>td*4>lorem3` → Table with 3 rows and 4 columns

**Nesting**

Use `>` to nest elements:

- `group>h2>lorem5` → Group block containing an H2 heading
- `div>p>lorem20` → Group block containing a paragraph
- `blockquote>p>lorem15` → Quote block with a paragraph inside

**Sibling elements**

Use `,` to create multiple sibling blocks in one go:

- `h2>My Title, p>lorem20` → An H2 heading followed by a paragraph
- `h3>lorem4, ul>li*3>lorem5, p>lorem10` → Heading, list, and paragraph

A comma with an abbreviation after it, `lorem` alone included, always starts a new block next to the first one, never inside it. So `ul>li>One, li>Two` gives a list with one item and then a paragraph, and a table gets either `thead`, `tbody` or `tfoot`, not several of them.

**Complex combinations**

- `group>h2>lorem5, p>lorem20` → Group block with a heading, followed by a paragraph
- `table>tr*2>td*3>lorem4` → 2×3 table filled with lorem ipsum

### Supported Block Types

- `p` → Paragraph
- `h1` to `h6` → Heading
- `ul` → List
- `ol` → Ordered list
- `table` → Table
- `group` or `div` → Group
- `blockquote` → Quote
- `pre` → Preformatted
- `li` → List item, inside `ul` or `ol`
- `thead`, `tbody`, `tfoot`, `tr`, `td`, `th` → Table parts, inside `table`

Any other tag is not expanded. It is added as plain text.

One abbreviation can create up to 500 elements and 50,000 words, with up to 20 tags inside each other. Tables can hold up to 5,000 of these words. You can expand as many abbreviations as you like.

### Use Cases

- **Theme & Plugin Developers:** Fill test pages with realistic block structures in seconds.
- **Designers:** Mock up page layouts with placeholder text before real content arrives.
- **Content Teams:** Scaffold recurring article structures (heading + list + paragraph) instantly.
- **Agencies:** Speed up staging-site builds with ready-made dummy content.

Did you like this plugin? Dislike it? Have a feature request? [Please share your feedback with us](mailto:support@bplugins.com 'Send feedback')

### Our other plugins

- [HTML5 Video Player](https://wordpress.org/plugins/html5-video-player/): embed videos in your posts and pages.
- [PDF Poster](https://wordpress.org/plugins/pdf-poster/): show PDF files inside a page.
- [Document Embedder](https://wordpress.org/plugins/document-emberdder/): show documents on your site.
- [3D Viewer](https://wordpress.org/plugins/3d-viewer/): display interactive 3D models.

== Installation ==

**From your WordPress dashboard (recommended):**

1. Go to **Plugins → Add New**.
2. Search for **"ShortCut and Dummy Text Generator"**.
3. Click **Install Now**, then **Activate**.
4. Open the **+** inserter in any post or page and add the **Lorem Ipsum Shortcut** block.

**Manual installation:**

1. Download the plugin `.zip` file.
2. Go to **Plugins → Add New → Upload Plugin**.
3. Choose the zip file and click **Install Now**, then activate the plugin.
4. Alternatively, unzip and upload the plugin folder to `/wp-content/plugins/` via FTP and activate it through the **Plugins** menu.

== Frequently Asked Questions ==

= What does this plugin do? =

It adds a special Gutenberg block where you can type Emmet-like abbreviations (e.g. `ul>li*3>lorem5`) and expand them into real WordPress core blocks by pressing Tab or Enter.

= Which Gutenberg blocks can it generate? =

It generates standard core blocks: paragraph, headings (H1–H6), ordered and unordered lists, tables, groups, quotes, and preformatted text.

= Does it work with any WordPress theme? =

Yes. The block only runs inside the Gutenberg editor and generates standard core blocks, so it is compatible with any theme.

= What happens to the ShortCut block after I expand an abbreviation? =

By default the block replaces itself with the generated blocks. If you turn off the **Replace block on Tab/Enter** toggle in the block, the generated blocks are inserted after it and the block stays, so you can keep generating more content.

= Can I generate multiple block types at once? =

Yes. Separate patterns with a comma: `h2>My Heading, p>lorem20, ul>li*3>lorem4` creates a heading, a paragraph, and a list in one keystroke.

= How do I control the number of lorem ipsum words? =

Append a number to `lorem`: `lorem10` gives 10 words, `lorem50` gives 50 words. Using `lorem` alone defaults to 20 words.

= Can I use real text instead of lorem ipsum? =

Yes. Just type your own text after `>`. For example, `h2>Hello World` creates an H2 heading with the text "Hello World". A comma only starts a new block when another abbreviation follows it, so `h2>Hello, world` stays one heading. A number alone is your own text too: `h2>2026` creates the heading "2026".

= Does the generated content stay if I deactivate the plugin? =

Yes. The plugin outputs standard WordPress core blocks, so the generated content is regular editor content that does not depend on the plugin.

= How many times can I use the block? =

Unlimited. Add as many instances as you need across any post or page.

= Where can I get support? =

Post your questions on the [WordPress support forum](https://wordpress.org/support/plugin/bplugins-lorem-generator/) or email [support@bplugins.com](mailto:support@bplugins.com).

== Source Code ==

The JavaScript and CSS in the `build` folder are compiled. Their human-readable source (the `src` folder) and the build files (`package.json` and `webpack.config.js`) are included in this plugin and are public on GitHub:

[github.com/bPlugins/lorem-ipsum](https://github.com/bPlugins/lorem-ipsum), version [1.1.0](https://github.com/bPlugins/lorem-ipsum/tree/1.1.0)

Versions 1.0.0 and 1.0.1 were released before this repository was used for releases and have no matching commit in it. Later versions are tagged there.

To build it yourself, with Node.js 22:

1. Download or clone the source code of the version above.
2. In its folder, run `npm ci`.
3. Run `npm run build`.
4. The compiled files are written to `build`.

No third-party library is included in the compiled files.

== Changelog ==

= 1.1.0 - 31 Dec 26 =
* Fixed the block crashing in the Site Editor, the Widgets screen and the Customizer
* Fixed Tab and Enter expanding the abbreviation while you type somewhere else in the editor
* Fixed new blocks going to the end of the post. With "Replace block" off they now go right after the block
* Fixed commas in your own text splitting it into several blocks, and nested tags of the same kind
* Changed: a number alone after `>` is now your own text, so `h2>2026` gives the heading "2026". For 10 lorem words use `p>lorem10`, not `p>10`
* Security: only the supported tags are expanded. Other tags, such as script or iframe, are added as plain text
* Added limits per abbreviation (500 elements, 20 levels, 50,000 words, 5,000 of them in tables), and a message when a block isn't allowed where you type
* Fixed invisible text in dark themes, and a block that is locked against removal being replaced
* The remove button now works with the keyboard, and all texts can be translated
* Tested with WordPress 7.2

= 1.0.1 =
* Re-write readme.
* Change Plugin name.

= 1.0.0 =
* Initial release
