# Changelog


## 1.2.11

- Fixed source navigation for short Markdown table delimiter cells.
- Fixed preview activation in narrow VS Code editor groups.
- Added working local relative-link navigation in the Webview.
- Restored code wrap/collapse controls and collapse styling.
- Added missing package configuration localization files.
- Fixed Markdown table rendering when separator cells contain fewer than three hyphens, matching VS Code’s built-in preview behavior.
- Limited separator normalization to table delimiter rows outside fenced code blocks.
- Fixed the preview content-width setting not being applied from VS Code settings.
- Fixed Home / End navigation to scroll the document viewport rather than the non-scrollable main container.
- Prevented Ctrl+O from throwing when the browser file input is unavailable.
- Removed duplicate VS Code state updates when rendering an empty document.
- Fixed numbered TOC entries being generated before their heading numbers were assigned.
- Fixed TOC navigation to headings inside collapsed HTML details sections.
- Added host-side relative-link validation, workspace-boundary checks, and symlink-safe resolution.
- Enforced remote-image privacy with a trust-aware CSP; refresh the Webview policy when the setting or workspace trust changes.
- Replaced the incomplete sanitizer stub with a strict local HTML allow-list sanitizer; raw HTML images now retain only validated attributes.
- Fixed collapsed-code copy, multiline table text export, CSV formula guarding, and numeric negative-value preservation.
- Fixed `$&`-style replacement corruption in code, Mermaid, and details placeholders.
- Fixed nested-list/raw-HTML image path rewriting and multiline inline-code image rewriting.
- Fixed reference definitions inside fenced code and valid Setext heading underlines.
- Prevented search from modifying Mermaid SVG text; refreshed search labels on language changes.
- Added system-theme change handling, observer disposal, pointer-cancel cleanup, and Escape modal cleanup.
- Normalized persisted settings and made startup error rendering safe from HTML injection.
- Added Node/static and browser DOM regression checks.

## 1.2.10

- Fixed CSV export so row-ending quotes are preserved and no stray apostrophes are appended to rows.
- Reworked CSV formula protection to add a leading apostrophe only inside fields that begin with a formula-sensitive character.
- Preserved CRLF/LF line endings, quoted fields, escaped quotes, and embedded line breaks during CSV export.

## 1.2.9

- Fixed wrapping for long unbroken text in Markdown prose, tables, and the table of contents while preserving code-block wrapping controls.
- Fixed blank / non-blank filter conditions so they are included when applying a column filter.
- Prevented Markdown column headings from being interpreted as HTML in the filter popover.
- Limited the initial filter value list to 500 entries and added value search for high-cardinality columns.
- Added Japanese and English labels for filter value search and truncated-value notices.
- Added preview restoration, host-side settings and CSV export support, and related extension configuration.

## 1.2.8

- Increased accordion `<summary>` title font size to `1.25em` and added a subtle bottom margin to improve visual distinction and readability.
- Added support for hiding HTML comments in the rendered preview while preserving comment text inside code blocks.
- Enabled safe HTML `<a>` and `<strong>` tags, including fragment links that scroll to matching element IDs within the preview.
- Opened supported external links in the default browser and blocked unsafe URL schemes.
- Preserved the previous search query when closing and reopening the search panel without automatically rerunning it.

## 1.2.7

- Improved in-document search across Markdown text, tables, and code blocks, with accurate match highlighting, live result counts, and current-match indicators.
- Fixed search panel positioning and theme-aware active-match styling; closing and reopening the panel no longer reruns the previous query.
- Improved table scrolling so gestures can chain to the Markdown preview at scroll boundaries.
- Refined automatic table column sizing to reduce unnecessary wrapping and recalculate widths when the container resizes, while preserving manually resized columns.
- Improved table header layout with natural text wrapping, centered and bottom-aligned action buttons, and more compact default column widths.
- Fixed Mermaid scrolling so gestures can propagate to the Markdown preview, and reduced the risk of diagram text being clipped.
- Expanded lightweight syntax highlighting for common programming languages and fixed language detection and fenced code block rendering, including blocks with `<pre>` attributes and nested `<details>` sections.
- Added regression fixtures covering 10 programming languages and nested collapsible code blocks.

## 1.2.6

- Redesigned the preview toolbar, arranging font size and content width controls horizontally with labels and **− / +** buttons.
- Added toolbar font size controls that update the preview text and stay synchronized with the font size setting in the settings modal.
- Improved toolbar spacing between the font size controls and the content width controls.
- Added support for collapsible sections using HTML `<details>` and `<summary>` elements, with dedicated styling for a clearer, more polished appearance.

## 1.2.5

- Simplified Preview tab titles to show the binoculars icon and file name without the colon separator.
- Reformatted JavaScript source files for improved readability without changing their behavior.
- Fixed the initial Preview loading sequence so the first document is rendered after the Webview is ready.
- Fixed Markdown rendering and source navigation for list items, including nested, repeated, ordered, and inline-formatted list content.
- Preserved Markdown characters such as underscores, backticks, URLs, and code content during rendering and source matching.
- Improved fenced/indented code handling, nested link/image parsing, and table cell parsing for embedded pipes and alignment.
- Further hardened Markdown rendering for task lists, escaped literals, intraword underscores, raw HTML text, code highlighting, and table action styling.
- Fixed GFM table column splitting when cells contain underscores, emphasis, links, escaped pipes, or inline code, while preserving source-cell mapping.
- Fixed a nested-emphasis parsing regression and source matching for literal triple underscores and raw HTML text.


## 1.2.4

- Fixed sidebar navigation so selected headings are not hidden behind the fixed reading toolbar.
- Added an offset between the selected heading and the fixed toolbar.
- Improved Table of Contents navigation positioning while preserving smooth scrolling.

## 1.2.3

- Improved table cell double-click source navigation for filtered and sorted tables.
- Preserved table row source coordinates so sorting/filtering does not change the original Markdown destination.
- Added a table-row source mapping fallback when a cell-level mapping is unavailable.
- Improved source navigation reliability for large Markdown documents by resolving ordinary Markdown locations lazily on double-click.
- Prevented source-location lookup failures from breaking the rendered preview.
- Avoided unnecessary full preview re-rendering when returning from the Markdown editor without document changes.
- Updated the live preview only after Markdown content changes, with a short debounce during continuous editing.

## 1.2.2

- Fixed Mermaid frames to follow the available VS Code preview width when resized.
- Fixed Mermaid drag positioning so the grabbed diagram moves consistently with the pointer.
- Fixed Markdown source navigation after double-clicking the preview by aligning source mapping with top-level rendered blocks.
- Synced Mermaid frame resize behavior with the browser version.

## 1.2.1

- Fixed Markdown image rendering for relative paths and URLs, including GIF images.
- Fixed image URLs containing `_`, `*`, and other Markdown-significant characters being interpreted as Markdown syntax.
- Integrated the Mermaid frame resize improvements from the browser version.
- Mermaid frame width and height can now be resized independently without resizing the diagram itself.

## 1.2.0

- Integrated the latest browser-version rendering and UI improvements into the VS Code extension.
- Improved Markdown normalization and code block rendering.
- Improved Mermaid rendering, zooming, panning, and fixed-frame behavior.
- Added Mermaid diagram-only view in a separate VS Code editor tab for the selected diagram.
- Improved sidebar default state and open/close behavior.
- Adjusted the VS Code preview maximum width for a more compact workspace.
- Improved Japanese and English UI localization.


## 1.1.1

- Synced the latest browser viewer improvements, including Mermaid pan/zoom behavior and compact table controls.
- Fixed the sidebar so it starts closed and can be opened and closed reliably.
- Added **Open with Markdown Workbench S** to Markdown editor tab context menus.
- Added **Open with Markdown Workbench S** to the preview webview context menu.

## 1.1.0

- Synced the VS Code extension with the latest Markdown Workbench web viewer updates.
- Added improved table filtering and sorting controls.
- Added column copy support.
- Added special table filter conditions and filter summaries.
- Improved code block controls and localized labels.
- Improved Mermaid controls and localization.
- Improved Japanese and English UI coverage.
- Kept the sidebar collapsed by default.
- Preserved double-click preview-to-source navigation.
