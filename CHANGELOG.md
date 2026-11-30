# Changelog

## 1.2.11

- Emptying a document now clears the table of contents and closes search instead of leaving stale entries. Duplicate-heading ids now follow GitHub numbering (the second occurrence gets `-1`), so in-document links written for GitHub resolve in the preview.
- Code-block and table view state is restored by content signature instead of position, so inserting or removing a block no longer shifts collapse/sort state onto a different block. Search highlights stay aligned on text whose lowercased form changes length (e.g. `İ`). Panel event subscriptions no longer accumulate in the extension context, and record cleanup can no longer remove a replacement panel's registration.
- Fixed table state signatures including the sort button's state-dependent glyph, which made sorted tables lose their sort/filter state on re-render.
- Fixed click-to-load failing with ERR_INVALID_IP_ADDRESS on current VS Code (Node) versions: the pinned DNS lookup callback now answers in the array form that Happy Eyeballs (autoSelectFamily) requires.
- Fixed the table of contents never opening in narrow (≤900px) preview windows: the stylesheet only showed the sidebar with a class the toggle never sets, so it now follows the same collapsed state as wide windows (as an overlay).
- Large documents stay responsive while loading: table initialization now runs in time-boxed slices after the document renders (a 20,000-line document with 1,250 tables is readable in ~2 seconds instead of ~23), and double-click source navigation is installed before table initialization so it works during load.
- Made click-to-load image fetching work in proxy and dual-stack environments: it now honors the VS Code `http.proxy` setting and the standard proxy environment variables (CONNECT tunneling for HTTPS; skipped when Node's built-in env-proxy is active), tries every resolved public address instead of only the first, and no longer fails a host outright when one DNS record is private (blocked only when no public address remains). Load failures now show a short reason in the notification so problems can be diagnosed.
- Hardened settings handling: workspace-provided preview settings are type/range validated on the host and re-normalized in the Webview before the settings modal uses them, and Webview-requested setting writes are validated per key (with save failures surfaced instead of silent).
- Fixed the host image rewriting pass becoming quadratic on very long lines (base64-embedded or minified content), which could stall preview updates.
- Closed a NAT64 gap in the click-to-load address guard (`64:ff9b::/96` and `64:ff9b:1::/48` embedding private IPv4 addresses are now rejected), added response error handling and a DNS deadline to image fetches, and excluded `tests/` from the packaged VSIX.
- Localized the `security.allowRemoteImages` setting description (English/Japanese) and documented remote images in the README; the render-error heading now follows the UI language.
- Added click-to-load for individual blocked remote images: clicking a blocked image placeholder asks the host to fetch just that image (http/https only, private/loopback/link-local addresses rejected, redirects re-validated, 10 MB / 15 s total caps) and swaps it in as a data URI, leaving the global remote-image policy and CSP unchanged.
- Fixed click-to-load fetches failing for redirected image URLs, IPv6-literal URLs bypassing the private-address guard (including hex IPv4-mapped forms), malformed redirect targets escaping as uncaught exceptions, and unbounded concurrent fetches (now capped at 3 with in-flight sharing per URL).
- Fixed previews closing when an external tool saves by delete-then-recreate: deletion now starts a 750 ms grace period that recreation cancels, with a final existence check.
- Fixed valid `id` attributes on supported raw HTML being stripped before the sanitizer's (previously unreachable) id validation; unsafe id values are still dropped.
- Fixed click-to-load results landing on detached DOM after a re-render (results retarget the same URL in the current document) and blocked images wrapped in links also navigating the preview (clicks no longer propagate).
- Added a "Load remote images" toggle to the preview settings modal, wired to `markdownWorkbenchS.security.allowRemoteImages` (still effective only in trusted workspaces).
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
- Fixed sort-restore toast spam: restoring a saved sort no longer notifies on every re-render.
- Fixed unclosed-backtick handling so HTML protection, comment stripping, and <br> normalization resume after a blank line. The same blank-line reset now applies to host-side image rewriting.
- Fixed TOC slugs to keep non-ASCII letters and numbers (Unicode letter/number/mark classes, preserving underscores as before), so headings such as Café generate working anchors.
- Added a Webview panel serializer for Mermaid diagram tabs that disposes them on reload instead of restoring a blank tab.
- Fixed previews not closing when the file is deleted outside VS Code (file-watcher delete event).
- Fixed heading source indexing so a trailing '#' that is part of the title (e.g. '# C#') is no longer stripped.
- Fixed trailing-pipe detection in table source mapping when the pipe is preceded by an even number of backslashes.
- Fixed paragraph source ranges so they stop at a following blockquote line.
- Fixed the settings modal document-width maximum to 1400 (matching settings/toolbar) and clamped line-height (1.2-2.5) and document-width (520-1400) inputs.
- Localized the TOC 'go to' aria-label and the Mermaid loading/error messages.
- Made CSV export use asynchronous file writing.
- Fixed the preview keybinding to also apply to .txt files and removed the webview/context menu entry that could open a different file.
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
