# CopyBlocks roadmap

Implementation priorities, stable numbered steps, and validation history. See [README.md](README.md) for usage.

## Current implementation status

**Steps 29–35 are complete and merged in PR #19** (2026-11-18), including integrated validation and whole-session cancellation. Step 33 retains the improved halftone; its dither change was reverted at user request. Opacity remains optional and isolated to background rendering and saved appearance metadata.

**Steps 36–37 and the Connect Four icon alternate are merged in PR #20** (2026-11-30). The game toggle is next to Priority and coexists with multiple selected tag filters and Priority. The first-grid-slot game placement supersedes the earlier above-the-grid placement.

Requested 2026-12-01: inline two-click deletion, mobile/touch Connect Four controls, Keep awake as a visibility-controlled block, and a compact pinned-note section. **Steps 38–46 are complete locally; next sequence: 47 → 48 → 49.** The new steps cover handle removal, tag management, import merging and Connect Four threats. Step 40 supersedes the postponed Step 28 presentation. Pinned-note tiles are squares (equal width and height); an empty pinned section stays hidden except for a minimal dotted target during a note drag.

Accepted: actual-size rendering, improved dithering/halftone defaults, a flat reverse-colors button between Color 1 and Color 2, and opacity for each color. Skip fine-tuning controls for pattern size/strength and gradient-stop placement. Extra presets/favorite palettes and note-edit Undo remain unselected ideas. Scope remains individual blocks; page/interface colors are unchanged. Connect Four's once-per-game Undo is implemented in Step 42. Step 43 replaces the single reverse-colors button with small up/down controls beside each color.

Target experience: the saved blocks are the main workspace from first load. No permanent editor above them. A block's **Edit** button opens editing inside that same block, with separate title, body and tags text boxes saved together; color has its own immediate-save editor. A minimal banner leaves room for the grid; Columns, Priority, words/icons and appearance controls live inside the blocks section alongside tag filters. Creation starts from a compact **New block** action in that section.

## Feature priorities and decisions

| Priority | Feature | Decision / next implementation |
| --- | --- | --- |
| P1 — complete | Inline delete confirmation | Step 38 implemented: Delete becomes Certain? in the same button; a second click deletes. Delete supports icon mode; Certain? always remains text. |
| P1 — complete | Touch-friendly Connect Four | Step 39 implemented: numbered press feedback, release-to-drop taps, scroll/hold cancellation and larger mobile controls. |
| P1 — complete | Keep awake block | Step 40 implemented: explicit Start/Stop, native wake lock with bundled video fallback; hiding stops activity. |
| P1 — complete | Compact pinned notes | Step 41 implemented: square title-only tiles, exact-text previews, empty-section hiding and cross-section dragging. |
| P1 — complete | Connect Four learning Undo | Step 42 implemented: one Undo per game, including after a loss, returning to the player's previous decision. |
| P1 — complete | Per-color move controls | Step 43 implemented: replaced Reverse colors with tiny up/down buttons beside each color; top has only Down, bottom only Up. |
| P1 — complete | Middle-click first detected link | Step 44 implemented: middle-click a normal or pinned note to open its first detected link in a new tab; preserve normal behavior when no link exists. |
| P1 — complete | Drag from anywhere on notes | Step 45 implemented: drag normal blocks and pinned tiles from their non-interactive surface, without needing the handle; preserve copying, links, editing and touch scrolling. |
| P1 — complete | Remove visible drag handles | Step 46: rely on surface dragging and retain unobtrusive access to existing keyboard reordering. |
| P1 — next | Tag management pop-over | Step 47: rename, merge and remove tags through an in-page pop-over, without native JavaScript dialogs. |
| P1 — planned | Merge backups | Step 48: append imported notes with duplicate preview while retaining the current collection. |
| P1 — planned | Connect Four threats | Step 49: toggle highlights for all immediate CPU winning moves. |
| P0 — complete | Text directly on fills; selectable text color | Step 36 implemented: no prose backplates, per-block Auto/Custom text color, reversible saves and backups. |
| P0 — complete | Connect Four as a grid block | Step 37 implemented: game toggle next to Priority; multiple tag chips, Priority and remembered game visibility coexist. |
| P0 — complete | In-block, component-level editing | Step 29 implemented: editing inside the selected block; combined title/body/tags save that closes editing, immediate color saves, protected draft transitions and on-demand creation. |
| P0 — complete | Actual-size fill rendering | Step 32 implemented: measured vector output, round dots, consistent CSS-pixel texture, batched resize rendering and resource cleanup. |
| P0 — complete | Pattern quality | Step 33 revised: retain improved halftone; restore Step 32 ordered dithering at user request. No fine-tuning controls. |
| P1 — complete | Compact reverse-colors control | Step 34 implemented: Color 1, flat swap button, Color 2; reverses two-to-four colors with immediate saving. |
| P1 — complete | Per-color opacity | Step 35 implemented: independent alpha for each color, including solid fills, with opaque text/actions and compatible backups. |
| P0 — complete | Blocks-first layout and unified toolbar | Step 30 implemented: minimal banner, more viewport space for blocks, view controls beside filters, and a collapsible game above the collection. |
| P0 — complete | Rework validation | Step 31 implemented and verified: whole-session Cancel/Escape, integrated regression and responsive visual review. |
| P0 | Restore existing controls and persistence | Implemented; preserve the original backup shape and storage keys. |
| P1 | Edit existing blocks | Implemented with Save Changes and Cancel Edit. |
| P1 | Tag filtering | Implemented in Step 7: separate tag metadata, safe chips and case-insensitive filtering. Legacy body/title hashtags remain unchanged and are not inferred as tags. |
| P1 | Tag chip appearance and interaction | Implemented in Step 8: smaller, muted button chips toggle the matching tag filter with a checkmark and keyboard support. |
| P1 | Color picker and color value | Implemented in Step 10: native note/background pickers, synchronized HEX fields, per-note color labels and contrast-aware text. |
| P1 | Editing visibility | Implemented in Step 13: temporarily show the edited block first with an Editing badge and animated dotted outline; saved order stays unchanged. |
| P1 | Block action placement | Implemented in Step 14: evenly spaced top Copy/Edit/Delete controls and bottom code controls. Step 16 replaces movement buttons with drag-and-drop. |
| P1 | Drag destination preview | Implemented in Step 16: drag handles replace Move up/down, with an empty dotted insertion placeholder and keyboard/touch support. |
| P2 | Words/icons toggle | Implemented in Step 15: persistent words/icons preference, inline Save/Cancel while editing and red Delete/Cancel controls. |
| P1 | Popular tag filters | Implemented in Step 17: as many frequent-tag chips/counts as fit, collapsible Show all tags and a visible active tag; no search boxes or URL filtering. |
| P1 | Color reuse shortcut | Implemented in Step 18: note HEX buttons fill the note picker without entering edit mode or saving. |
| P1 | Compact interface | Implemented in Step 14: a smaller page/block title area and adjacent responsive control groups. |
| P2 | Backup interface | Implemented in Step 19: compact Backups dialog, validation, preview counts, explicit replacement and storage-failure recovery. |
| P1 | Wrapping / separate blocks div | Implemented responsive wrapping and a separate saved-blocks section. |
| P2 | Detect links | Detected-link lists and live editor preview preserve card-click copying. Step 17 removed URL filtering. |
| P2 | Barcode / QR | QR and Code 128 implemented with bundled open-source encoders and independent decode tests. Veto case normalization: exact text is preserved. |
| P2 | Matching link and QR numbers | Implemented in Step 9: centered QR overlays; number links/codes only when multiple distinct links exist. Full text QR stays separate. |
| P1 | Persistent code pinning | Implemented Step 11: restore pinned code overlays after reload; no creation checkboxes or inline code images. |
| P2 | Barcode generation | Implemented Step 12: block-width QR/Barcode overlay, automatic retry after width changes, persistent pinned format and combined action label/icon. |
| — | Request feature entry point | Discontinued at user request; do not implement Step 4. |
| — | Document Picture-in-Picture | Discontinued at user request; do not implement Step 5. |
| — | Desktop packaging | Discontinued at user request; do not implement Step 6. |

## Executable implementation plan

To start a task, prompt **"Begin work on Step X in ROADMAP.md"**. The numbered steps below are stable identifiers; do not renumber them when a step finishes. Steps 1–3, 7–22 and 24–26 are **Complete**; Step 23 is **Superseded**. Steps 4–6 are **Discontinued**. Step 27A is **Complete**; optional Stages 27B–C remain unimplemented. Step 28 is **Postponed** at user request. Steps 29 and 32–34 are **Complete**; next execution order is **35 → 30 → 31**. Review the standard Connect Four game before selecting a variant; Stage 27B requires clarification of the removal rule. Do not resume discontinued or postponed steps unless explicitly requested. New requests are scoped below; they are not implemented merely by being added to this plan.

### Instructions for the implementing agent

- Version control: use one active feature branch based on current `main` and one PR targeting `main`. Do not create stacked PRs unless explicitly requested. Explain what is local, pushed, and merged. When authorized to clean up, verify merged content before deleting branch names. The assistant handles implementation, testing and requested commit/push/PR preparation; the user reviews/merges unless they explicitly delegate merging. Push does not mean merge.
- Treat the selected step as authorization to implement its stated scope, including necessary local fixes and checks. Read the current code and repository instructions first; do not stop at proposing another plan.
- Execute only the requested step. Check the dependencies listed under that step and preserve features from steps already completed. Later refinements do not reopen the historical completion status of earlier steps.
- Use the defaults below without asking the user to repeat decisions. Ask only when a genuine blocker or a change outside the stated scope requires input.
- Preserve existing local storage keys, legacy JSON backups, exact copied text and offline operation. Render user content safely. Optional APIs must be detected at runtime.
- Run the existing regression harness in an isolated profile and add focused checks for the new behavior. Never run the destructive harness against the user's working data.
- Update the selected step's status to **Complete** only after its acceptance criteria pass. Record changed behavior, validation evidence and remaining limitations under that step. If blocked, record the specific blocker and leave the step incomplete.
- End with a concise implementation and validation report. Commit or push only if requested in that work session; this roadmap does not authorize future automatic publication.

### Step 1 — Close the remaining regression coverage gaps

**Status:** Complete (2026-11-09). **Priority:** P1.

Scope: extend the browser harness to cover reload persistence, clipboard success and rejection, downloaded JSON contents, drag-and-drop, corrupt saved JSON, storage write failure and narrow-screen wrapping. Use controlled browser mocks for permission/storage failures and identify those checks as simulated. Add a repeatable runner using an isolated temporary browser profile; document prerequisites and one command to run it. Keep the app build-free.

Acceptance: the runner exits unsuccessfully on assertion failures; baseline checks and new checks pass; failed clipboard operations never report success; corrupt stored data stays untouched until explicit replacement; export includes every block even while filtered; long unbroken text fits at 320px and desktop widths. Document anything that still requires a physical browser permission prompt or manual interaction.

Implementation: expanded `tests/browser.js` to 40 assertions and added `tests/run-browser-tests.ps1`. The runner launches Chrome/Edge with a unique temporary profile, polls completion through the local debugging connection, verifies the actual downloaded JSON against the full collection while filtered, and removes its temporary profile/downloads. The app remains build-free; no application changes were needed.

Validation: all 40 assertions plus actual download verification passed in headless Chrome. The `-ForceFailure` probe failed intentionally with exit code 1. Real reloads preserve blocks, preferences and drag order; layout checks pass at 320px and 1200px. Simulated clipboard rejection replaces prior success feedback, a simulated quota failure preserves stored data, and corrupt JSON remains untouched until confirmed replacement. Clipboard APIs and drag events are controlled simulations; physical permission dialogs, OS clipboard integration and pointer-driven drag gestures remain manual release checks.

### Step 2 — Detect links without changing copy behavior

**Status:** Complete (2026-11-09). **Priority:** P2.

Planned refinement: Step 9 adds ordered link lists and corresponding per-link QR numbers.

Link detection remains automatic. The former Step 11 Detect links checkbox proposal is deferred; Steps 11–12 now concern persistent code overlays.

Scope: derive distinct HTTP(S) links dynamically from each block's text, using URL parsing and safe DOM construction. Show detected URLs as a list under a Detected links heading, without an Open link prefix. Preview links live under the text editor and include detected URLs in the filter alongside hashtags. Recompute after edits and imports; do not store redundant link metadata. Leave ambiguous punctuation outside a link where possible and document the detection rule.

Acceptance: clicking the card still copies the exact text; link actions open a new tab with `noopener` and `noreferrer` and do not copy; non-HTTP(S) schemes and HTML payloads cannot become executable links. Test multiple links, duplicates, punctuation, edits, imports and text without links.

Implementation: HTTP(S) URLs are parsed and deduplicated dynamically at render time, with no added stored fields. Native links open a new tab with `noopener noreferrer`, display their destination and do not trigger card copying. Links refresh after edits, imports and reloads, and long destinations wrap on narrow screens. The editor has a live Detected links list; saved cards show the same list below their body. Filter by hashtag or detected link groups the available choices and matches an exact detected URL. A removed selection resets to All blocks; reordering stays disabled while filtered.

Detection rule: recognize explicit `http://` or `https://` at the start of text or after whitespace, an opening bracket, angle bracket or opening quote. Stop at whitespace, quotes or angle brackets. Trim trailing sentence punctuation (`.,!?:;`) and unmatched closing brackets; retain balanced parentheses inside URLs. Normalize with the browser URL parser and deduplicate the parsed result. Bare domains, relative paths and other schemes are not detected. Ambiguous literal trailing punctuation must be percent-encoded to remain part of a detected URL. The original body is never rewritten.

Validation: all 67 browser assertions (40 baseline plus 27 link/list/filter checks) and actual JSON download verification passed. Checks cover duplicates, punctuation, query parameters, safe schemes, inert HTML, edit/import/reload refresh, exact copying, isolated-tab attributes, 320px wrapping, live preview updates, combined filtering and stale-selection resets. Navigation is suppressed during the click-isolation test to avoid opening external sites; actual destination loading remains a manual check using an ordinary native link.

### Step 3 — Generate QR codes on demand

**Status:** Complete (2026-11-09). **Priority:** P2.

Planned refinement: Step 9 adds numbered per-link QR codes. The current implementation generates one full-body QR per block, so multiple matching link/QR pairs require new behavior rather than only labels.

Step 11 adds persistent overlay pinning; Step 12 adds barcode format selection in that overlay. Neither step adds creation checkboxes or inline code images.

Scope: implement QR first, using a bundled, licensed encoder with no network requests or CDN dependency. Add a Show QR / Hide QR action per block, encoding the exact text on demand. Keep generation lazy; regenerate visible codes after an edit and release removed views. Provide an accessible text description and an understandable message for content that exceeds the encoder's capacity.

Acceptance: independent decoding round trips preserve mixed case, Unicode, URLs and multiline text; ordinary block clicks still copy; QR actions do not accidentally copy; oversized input leaves the application usable; imports and edits cannot display stale codes. Record the library version/license and tested capacity. Veto case normalization. Linear barcodes remain deferred until a symbology and scanner requirement are supplied; they are not part of this step.

Implementation: local canvas rendering uses the bundled MIT-licensed Project Nayuki encoder (publisher snapshot dated 2026-11-09, pinned by SHA-256). Show QR generates lazily; Hide QR removes its cached view. Visible codes update after edits, unchanged codes are reused, and replacement imports/deletions discard old views. The exact UTF-8 body is encoded with ECI 26 and medium error correction. Canvas descriptions support assistive technology; oversized or invalid Unicode input produces a message while copying remains available. QR visibility and images are never persisted in backups.

Validation: all 104 browser assertions plus real JSON download verification passed. The independent jsQR 1.4.0 decoder recovered exact mixed case, Unicode/emoji, combining characters, URLs, multiline whitespace and leading BOM text from rendered canvas pixels. Tests also cover lazy generation, show/hide isolation, regeneration after edits/imports, deletion, accessible description, 320px fit and the 2,330-byte limit. Both 2,331 ASCII bytes and 2,332 UTF-8 bytes fail gracefully; shorter edits recover. Invalid surrogate text is rejected without substitution. Dependency source identifiers, hashes and licenses are in [vendor/README.md](vendor/README.md).

Limitation: physical camera/scanner testing remains manual, particularly for dense codes reduced to fit a narrow card. The automated decoder reads the original canvas pixels, not a photograph or CSS-scaled screenshot. Linear barcodes are still outside this step.

### Step 4 — Add a feature-request entry point

**Status:** Discontinued (2026-11-13), at user request. Do not add an in-app feature-request entry point. Step number retained for history.

### Step 5 — Add optional Document Picture-in-Picture

**Status:** Discontinued (2026-11-13), at user request. Do not implement a pop-out window or Document Picture-in-Picture. Step number retained for history.

### Step 6 — Evaluate desktop packaging

**Status:** Discontinued (2026-11-13), at user request. Do not evaluate or implement desktop packaging. Step number retained for history.

### Step 7 — Separate tags from copied content

**Status:** Complete (2026-11-10). **Priority:** P1. Numbered 7 to preserve existing step identifiers.

Completed refinement: Step 8 makes the chips visually subtler and clickable to toggle filtering.

Scope: add a dedicated Tags field to the editor and store tags as a `tags` array on each block, separate from `title` and `text`. Accept comma-separated labels, trim whitespace and an optional leading `#`, remove empty labels, and deduplicate case-insensitively. Render tags as separate chips and build the filter from tag metadata only. Editing, export, import and reload must preserve tags. Copy always uses the exact body; never append metadata.

Migration default: legacy blocks without `tags` load with an empty array. Do not silently strip or rewrite existing body/title hashtags, infer new tags, or change copied text. Users can move old hashtags into the new field during editing. Validate optional `tags` as an array of strings; malformed imports leave the current collection untouched. Existing backups without tags remain supported. Update the earlier hashtag tests to use explicit metadata rather than body text.

Acceptance: a block with body `Hello` and tags `work, urgent` copies only `Hello`; a literal `#example` in the body remains literal text and does not create a filter tag. Tags can be added, edited and removed independently, survive reload/export/import, filter case-insensitively, and render safely with Unicode and HTML-like input. Invalid tag data cannot replace valid stored blocks. Existing text, whitespace and emoji remain byte-for-byte unchanged through migration.

Implementation: a dedicated Tags input stores a `tags` array independently of title/body and displays inert text chips. Commas delimit labels, whitespace and an optional leading `#` are trimmed, and empty/case-insensitive duplicates are removed while retaining the first spelling. The same normalization applies to imports. Tags and detected links have distinct filter identifiers, so even a URL-shaped tag cannot collide with a detected URL. Edits/cancel/reset update the tag field, and deleting the final selected tag resets the filter to All blocks.

Migration: old browser storage is read without rewriting it on page load; missing tags become an empty array in memory and are included on the next save/export. Old body/title hashtags are not moved or removed. Add them manually in the Tags field if desired. Copy and QR always use the unmodified body.

Validation: 126 browser assertions plus actual downloaded JSON verification passed. Added checks cover normalization, chips, editing/removing/cancelling, reload persistence, tag exclusion from copy/independently decoded QR, legacy imports/storage, invalid tag schemas, safe Unicode/HTML-like labels, case-insensitive filtering, URL/tag collisions and backup round trips. The downloaded backup includes explicit tags for visible and filtered-out blocks. No new manual-test limitation beyond the existing browser/clipboard/physical-scanner checks.

### Step 8 — Subtle tag chips with filter toggles

**Status:** Complete (2026-11-10). **Priority:** P1. **Dependency:** Step 7.

Scope: reduce chip visual weight with slightly smaller text/padding, a light-gray background and a softer border, while retaining readable text and a clear focus indicator on every block color. Make chips native buttons with an accessible pressed state. Keep them comfortable to click even when visually compact.

Interaction default: clicking an inactive chip shows blocks containing that tag, case-insensitively; clicking the active tag again clears the filter and shows all blocks. Clicking a different tag replaces the current selection. This toggles the tag filter on/off; it does not delete tags, hide chips or introduce an exclusion filter. Use the existing single-selection filter and synchronize its dropdown, active chip appearance and `aria-pressed` state across every visible matching chip. Clicking a chip while a detected-link filter is active switches to that tag filter.

Acceptance: mouse, Enter and Space toggle the same behavior; chip clicks do not copy text or initiate block dragging. An active tag is recognizable without relying on color alone. Re-rendering preserves keyboard focus where the selected chip still exists. Clearing the last instance of a selected tag restores All blocks. Verify mixed-case tags, Unicode, URL-shaped tags, link-to-tag switching, repeat clicks, edits/imports and narrow layouts. Existing copy, QR and saved-data behavior remains unchanged.

Implementation: tag chips are native buttons with smaller text, a muted gray background, softer borders and a minimum 28px height. A pressed chip uses bold text plus a checkmark; a two-tone focus ring stays visible against different block colors. Clicking a tag toggles the existing dropdown filter, synchronizes matching chip states and restores focus to the same block/tag after rendering. Chip pointer gestures are excluded from block dragging, and chip activation never copies the body. Removing a focused chip falls back to the filter control.

Validation: all 145 browser assertions plus actual downloaded JSON verification passed. The runner now sends native Enter/Space key events through Chrome's debugging protocol. Checks cover repeated clicks, focus retention, pressed states, non-color indicators, Unicode, URL-shaped tags, dropdown synchronization, link-to-tag switching, drag prevention, compact target height, 320px wrapping, imports and removal of the last selected tag. Existing copy, QR decoding and persistence checks still pass. Physical pointer-driven dragging remains a manual release check; chip drag isolation is exercised with synthetic pointer/drag events.

### Step 9 — Centered QR overlays and numbered link codes

**Status:** Complete (2026-11-12). **Priority:** P2. **Dependencies:** Steps 2–3.

Completed refinement (2026-11-12): opening QR defaults to the first detected link, or Full text QR when no link exists. The QR image is a keyboard-accessible copy button for exactly its selected payload; it does not copy the entire note when a link code is selected. A top-left pin icon holds the overlay open against outside clicks and Escape, with an accessible pressed state. A red X at top right explicitly closes even a pinned overlay and returns focus. Unpin restores normal dismissal. Pinning is session-only, survives unrelated renders and does not enter backups; explicit closure resets it. This refinement supersedes any earlier assumption that the full-body QR is the default or QR-image clicks do nothing.

Refinement validation: all 379 browser assertions and actual downloaded JSON verification passed, including first-link defaults, exact link/body copying through mouse/native Enter, pin placement/state, outside/Escape behavior, retained selection across rerenders, explicit red-X closure and unpinning. No separate roadmap step was needed.

Additional presentation requests: remove the redundant “Scan to read full block text” caption. Keep a concise Full text QR / Link N identifier where needed. Clicking outside the QR panel dismisses it, as do Close and Escape, without copying the underlying block or starting a drag. Return focus to the opener; interactions inside the panel must not dismiss it.

Presentation refinement: show QR codes in an overlay centered on their own block instead of inserting them into the text flow. This supersedes Step 14's inline QR placement when Step 9 ships. Keep the block's size and position stable. Provide a clearly labeled Close control, Escape dismissal, focus return to the opening control, and prevent overlay interactions from copying or dragging the block. Fit short cards and 320px screens without clipping the QR quiet zone; preserve scannability and accessible error messages. For multiple link codes, use a compact labeled selector within the overlay, retaining the matching link numbers and distinct Full text QR label. Verify positioning, dismissal, keyboard access and independent QR decoding.

Scope: number detected links and link codes only when a block contains more than one distinct link. A single link uses an unnumbered list entry and a Link code label. For multiple links, use ordered lists in the editor preview and saved blocks, numbered 1, 2, 3 in first-appearance order; repeated occurrences of the same parsed URL share one number. On saved blocks, provide on-demand QR views for those links, labeled **Link 1**, **Link 2**, etc., so the list and QR images can be matched at a glance. Each link QR encodes exactly the destination represented by its matching detected link, using the existing URL parser's normalization. Do not include the display number in the encoded payload.

Preserve the existing exact-body QR under a distinct **Full text QR** label; it must not be numbered as if it represents one detected link. With no detected links, only the full-text QR is available. Keep generation local, with Show/Hide controls and accessible descriptions identifying the block and link number. If Step 11 is implemented, restore only pinned overlays and their selected payload; unpinned codes remain on demand. Step 12 adds the alternative barcode format in the same overlay. The editor needs numbered link preview only; QR generation remains on saved blocks. Numbering is derived presentation state, not stored metadata, and restarts at 1 for each block.

Acceptance: a block with three distinct links shows three matching link/QR identifiers, and an independent decoder recovers the correct destination from each image. Full-text QR continues to decode to the complete original body. Deduplication, punctuation handling, edits, imports and link removals update list order, labels and visible QR payloads together without stale associations. Reordering or filtering blocks does not change their internal link numbering. QR controls and link clicks do not copy the body; ordinary card clicks still do. Verify zero/one/multiple links, repeated URLs, long destinations, failed QR generation and 320px layout. Numbers never enter copied text, stored bodies or backup metadata.

Implementation: QR content uses a centered absolute overlay without changing card dimensions. A compact selector switches between exact Full text QR and normalized detected-link payloads; only multiple distinct links receive Link 1/2/3 labels. Single-link blocks use Link. Numbering is derived in first-appearance order and duplicates share one entry. The old scan caption is removed. Close, Escape and outside mouse/touch activation dismiss the panel and restore opener focus; inside interaction stays usable. Outside pointer presses cannot start block dragging or copy the underlying note. Cached views survive unrelated rendering and regenerate after text edits.

Validation: all 354 browser assertions plus actual downloaded JSON verification passed. Independent decoding covers three matching numbered link codes, single/repeated links and exact full-body QR; additional checks cover stable card dimensions, centered placement, Close/Escape/outside mouse and touch dismissal, focus, 320px fit, caption removal and edited payload refresh. Existing oversized/invalid Unicode and filtering/reorder tests remain passing. Physical scanning and screen-reader behavior remain manual release checks.
### Step 10 — Replace color presets with a picker and HEX value

**Status:** Complete (2026-11-10). **Priority:** P1.

Scope: replace the existing note color dots and page-background preset menu with native color pickers and synchronized editable HEX fields. Use the existing `color` and `preferredColor` storage fields, normalizing supported opaque colors to `#RRGGBB`. Show a small, muted color-value label on each note, such as `#F8F8F8`. This is presentation metadata, not a filtering tag, copied text or QR/barcode payload. HEX is the default numeric representation; a separate RGB entry mode is optional only if it materially improves usability.

Acceptance: picker changes update the HEX field and vice versa; invalid/incomplete input shows validation without replacing the last valid color. Existing HEX, RGB and named CSS colors load compatibly; define and document a deterministic opaque fallback for legacy transparent colors. Create/edit/cancel/reload/export/import preserve the intended color. Arbitrary selected colors retain readable text, links, controls, chip labels and focus indicators through contrast-aware styling. Changes to background color never overwrite note colors. Verify keyboard access and narrow layouts.

Implementation: native note/background color inputs replace the preset dots and color menu. Six-digit HEX fields accept an optional `#`, normalize to uppercase, and synchronize with their pickers. Invalid or incomplete entries retain the last valid color, show an inline message and prevent saving a note until corrected. Editing loads the stored note color; cancel/save restore the creator's previous color. Background changes use `preferredColor` independently of note colors. Each note displays a neutral HEX label excluded from tags, copied text and QR payloads.

Legacy behavior: existing supported opaque CSS HEX/RGB/named colors normalize to sRGB `#RRGGBB` on load/import. Partially transparent, transparent, invalid or context-dependent colors use `#F8F8F8` for notes and `#F0F0F0` for the page. Storage is not rewritten merely by loading; normalized values are saved/exported on the next relevant action. The fallback deliberately avoids background-dependent alpha compositing.

Validation: all 177 browser assertions plus actual downloaded JSON verification passed. Checks cover field synchronization, invalid input, edit/cancel, reloads, backup round trips, legacy conversion, transparent fallback, background/note isolation, copy/QR exclusion, input labels/focus and 320px fit. Computed body/title/link contrast and opaque chip/label/button surfaces passed a 4.5:1 check across black, white, gray and primary-color notes. Text uses black or white based on relative luminance; focus rings use dark and white layers. Native operating-system picker dialog interaction remains a manual check; automated tests exercise its input events and editable HEX alternative.

### Step 11 — Persistent code-overlay pinning

**Status:** Complete (2026-11-12). **Priority:** P1. **Dependencies:** Steps 3, 9.

Replace the creation-checkbox proposal with persistent pinning from the existing code overlay. Do not add Generate QR or Generate barcode controls to the creator/editor. Codes appear only in centered overlays, never as inline content in the block body. Keep note dimensions and body text unchanged. Link detection retains its current automatic behavior; the previously proposed Detect links checkbox is deferred outside these steps.

Proposed interaction: one code overlay per note, with the existing pin at top left, flexible content selector between controls, and red X at top right. Pinning saves the overlay's open state and chosen payload so reload restores the same code. Step 12 extends this state with QR/Barcode format selection. Pinned overlays ignore outside clicks and Escape; unpinning leaves the panel open for this session but removes automatic reopening. Explicit X/Hide closes it and clears its saved pin. Ordinary unpinned openings stay session-only. These close/unpin semantics are part of this draft for review.

Persist validated per-note presentation settings, not generated images. New and legacy notes default to unpinned. Keep settings in JSON backups, preserve them through edits and unrelated renders, and reject malformed settings without replacing existing notes. Store full-text versus a link destination rather than a fragile link-list index; if editing removes the selected destination, fall back to the first remaining link or full text and announce the change. Duplicate notes start unpinned. Filtered-out notes must not force themselves visible merely because they are pinned; restore the overlay when they become visible again. Pin persistence must not save an unfinished editor draft or reorder notes. A failed settings write must report the error without claiming the pin was saved.

Acceptance: test pin/unpin/X/Hide behavior, reload, export/import, legacy defaults, invalid settings, edits/removal of selected links, duplicate defaults, filters/search/priority views, inaccessible storage, focus return, and 320px overlays. Keep QR payloads independently decodable and copied text exact. Preserve conditional numbering: one link is unnumbered; multiple links have matching numbers. Do not generate codes for hidden notes.

Implementation: optional per-note codePin settings store QR format and full-text/null or the exact normalized link destination. Pin, unpin, selected payload and explicit closure persist transactionally without saving editor drafts. Reload/import restores only visible pinned notes; duplicates remain unpinned. Removing a selected link during a saved edit chooses the first remaining link or full text and announces the fallback. Failed writes retain the prior state and draft. Generated code images remain runtime-only overlay content.

Validation: all 443 browser assertions and actual JSON download verification pass. Tests cover selected-link restoration, full-text selection without draft saving, backup restoration, hidden notes, fallback after editing, duplicate defaults, unpin versus close, malformed pin settings and simulated pin/close persistence failures. Note saves now preserve the unsaved editor draft on storage failure instead of adding an unsaved card to the session.
### Step 12 — Barcode support in the shared code overlay

**Status:** Complete (2026-11-13). **Priority:** P2. **Dependency:** Step 11.

Implementation: bundled JsBarcode 3.11.6 (MIT) generates Code 128 with automatic code-set selection and checksum. Supports printable ASCII U+0020–U+007E, up to 512 characters; rejects controls, Unicode and empty payloads without changing text. Bars use 2px modules, 80px height and 20px quiet zones. The shared overlay spans its parent block. If the encoded width cannot fit, show **Too wide. Reduce columns.** and a Use QR fallback. Changing Columns or resizing automatically retries and displays the barcode once it fits, without another click. Pinned format/payload survives reload and backup restoration. The combined action supports words and QR / barcode icons.

Validation: all **451 browser assertions** and actual downloaded JSON verification passed. Independent ZXing decoding checks numeric, mixed-case, punctuation/space and URL payloads from rendered pixels. Checks include narrow-width error and automatic recovery after reducing columns, format/payload persistence, unsupported inputs, copy accuracy and QR fallback. See [vendor provenance and limits](vendor/README.md). Physical scanner accuracy remains best effort.

Implement Code 128 using only free/open-source code or an original open-source implementation, bundled locally. No proprietary software, paid dependencies, license keys or hosted encoder services. Retain required open-source license notices; open source is licensed, not license-free. Add the encoder to the same overlay; no creation checkboxes and no inline barcode images. Use Code 128 and document the supported code sets, character/encoding limits, checksum, quiet zones and sizing rules. Apply a conservative functional-width/module-size limit based on the rendering space; if a payload is too long to produce a usable barcode, show an explicit too-long error and offer QR. Reject prohibited characters or unsupported encoding with a specific error; do not replace, truncate or silently transcode them. Accuracy is best effort supported by independent decoding tests, not an unverified scan guarantee. Ask for the intended scanner/identifier format if needed. Do not assume a barcode can represent every QR payload.

When barcode support is functional, rename the block action **Show QR/Barcode**, with **Hide QR/Barcode** while open. In icon mode, show a local QR symbol, a slash, and a distinct barcode symbol, with an accessible name and tooltip matching the word version. Until that support exists, retain the truthful Show QR/Hide QR label rather than offering a nonfunctional barcode action.

Proposed interaction: select QR or Barcode within the shared overlay; show one format at a time. Persist the selected format and payload with the pin, so either a pinned QR or a pinned barcode returns after reload. The pin and red X apply to the shared overlay. Keep the payload selector between those corner controls; integrate format selection compactly without adding clutter to the main block. A format switch retains the selected payload. Clicking the rendered QR/barcode, or activating it by keyboard, copies exactly the represented text/link, never its display label or priority tag. This extends barcode payload choices to the same full-text/link choices as QR.

Unsupported payloads show a clear error inside the overlay and offer switching to QR; never silently trim, uppercase, truncate, substitute text, or change the selected payload. Preserve the original note, copied text and custom arrangement. Cache generated content only while appropriate and invalidate after payload/format changes. No network encoder or CDN at runtime.

Acceptance: independently decode supported barcode payloads exactly; verify both formats' pin/reload/import behavior, selected link/full-text preservation, format switching, edits, invalid settings, unsupported Unicode/length, copy activation, combined word/icon labels, X/unpin semantics, and narrow layouts. Document encoder version/license, symbology and limits. Physical scanner validation remains separate from automated decoding.
### Step 13 — Bring the edited block to the top and highlight it

**Status:** Complete (2026-11-10). **Priority:** P1.

Scope: while editing, temporarily show the existing block first in the saved-block section, immediately below the creator/editor, with a moving dotted outline. Mark it visibly as **Editing** and expose that state to assistive technology. Use a lightweight CSS animation that does not shift layout or interfere with buttons, links, focus indicators or text selection. Honor `prefers-reduced-motion` with a static dotted outline.

The promotion is display-only: preserve the underlying saved order and export order. Save or Cancel removes the edit highlight and restores normal placement. Editing a different block moves the highlight to that block without creating a duplicate. If filtering would hide the edited block, keep it visible in the first position as an explicitly labeled editing exception; report filtered matches separately from that exception. Freeze reordering while editing to avoid confusing temporary placement with a saved order change. Delete, clear and confirmed replacement import must cleanly end the affected edit session.

Acceptance: only one block is marked Editing; it remains discoverable during filtering and after unrelated renders. Save/Cancel, switching edits, deletion and imports clear or transfer the state correctly. Saved/exported order never changes merely from entering/exiting edit mode. The outline stays visible on all note colors and at 320px, has a reduced-motion fallback, and does not disrupt keyboard focus or existing QR/tag/link behavior. Edit highlighting and temporary placement are never persisted in backups.

Implementation: the renderer promotes the existing edited record in a temporary display sequence while all mutations and exports retain the original array indices/order. An Editing badge and two-tone moving dotted outline identify the block; reduced-motion mode uses the same static outline. Filter exceptions remain first with an explicit label and a separate match/exception count. Movement buttons and drag/drop are disabled throughout editing. Save, Cancel, switching edits, deletion, clearing and confirmed replacement imports restore or transfer the state, with Edit focusing the text entry without scrolling the page; Cancel returns focus to the title field.

Validation: all 198 browser assertions plus actual downloaded JSON verification passed. New checks cover display versus saved/export order, one accessible editing marker, focus, visible QR/link preservation, reorder prevention, filtered exceptions/counts, save/cancel/switch cleanup, deletion/clear/import cleanup, 320px fit and native browser reduced-motion emulation. The outline ignores pointer events and adds no layout dimensions. Animated styling is implemented; full visual review on physical devices remains part of manual release checks.

### Step 14 — Compact layout and block action placement

**Status:** Complete (2026-11-11). **Priority:** P1.

Layout refinement: reduce the page title/header height and block-title padding without truncating meaningful titles. Use adjacent, aligned controls for related fields (title/tags where space permits, color/HEX, action groups and backup controls) rather than separate full-width stacked panels. Keep the body textarea comfortably usable. Use responsive grid/flex layouts: compact rows on desktop, sensible wrapping/stacking at narrow widths, visible labels and a tab order matching the visual order. Do not shrink interactive hit areas merely to save space. Coordinate the backup entry point with Step 19.

Scope: place **Copy**, **Edit** and **Delete** in an evenly spaced row aligned to the top border of each block. Reserve space so the controls do not overlap the title, the editing outline or content. Place **Show/Hide QR** and, when implemented, **Show/Hide barcode** in an evenly spaced row anchored at the bottom of the block, even when neighboring cards have different content heights. The newer Step 16 request supersedes the previous Move up/down row: use drag-and-drop with a destination placeholder instead. If Step 16 is not yet complete, retain existing movement controls temporarily rather than removing the keyboard reordering path.

Historical placement (superseded by Step 9 and revised Steps 11–12): rendered code images remain content above the bottom code-control row; opening a code must not move those controls into the middle of the block. Do not add a nonfunctional barcode control before Step 12. When barcode support arrives, use the same code-control row. Maintain equal spacing for whichever code controls exist. Preserve all current confirmation, filtering, editing, copy and Show/Hide behavior.

Acceptance: verify reduced header/title whitespace and adjacent control groups without horizontal overflow at 320px or overlap at 200% zoom. Inspect short/long text, titles, tags, multiple links, visible QR images and error messages at mobile and desktop widths. Top and bottom controls remain evenly distributed without overflow, clipped focus rings or title overlap. Keyboard tab order follows the visual order; control clicks never trigger the card's copy handler. Existing disabled movement rules, including editing rules if Step 13 is present, remain effective. Test with the words/icons preference if Step 15 is already implemented.

Implementation: the smaller header wraps its toolbar, title/tags share a desktop row, and note color/save controls sit alongside one another when space permits. Narrow layouts stack in DOM order. Each card starts with equal-width Copy/Edit/Delete buttons and ends with a bottom-aligned footer containing QR controls and the temporary movement row. QR images and errors remain above that footer; titles remain fully readable.

Validation: all 259 browser assertions and actual downloaded JSON verification passed. New checks cover desktop adjacency, equal action widths, unequal-height card footer alignment, visible QR/error placement, native Tab order, 320px wrapping and 200% CSS zoom. Physical-device visual review and browser-level zoom remain manual release checks.

### Step 15 — Toggle block actions between words and icons

**Status:** Complete (2026-11-11). **Priority:** P2. **Dependency:** Step 14.

Editing controls refinement: remove the separate Editing badge/save button. On the block being edited, replace Edit with Save and Delete with Cancel in the existing top row; keep Copy available. Save uses the current editor validation/save path and Cancel discards the draft through the existing cancel path. Preserve the dotted outline and accessible editing state without a separate visible Editing label. Delete and Cancel always use visible red foreground text (and red icons in icon mode) on a contrast-safe control surface, independent of the note color. Apply this rule to other Delete/Cancel controls, including backup cancellation. This supersedes Step 13's badge and the Editing-control wording below. Test invalid Save, Cancel restoration, focus, disabled reordering and contrast in both modes.

Scope: add a clearly labeled button at the top of the page that toggles block action controls between words and icons. Default to words and persist the preference in its own local-storage setting. Apply it to Copy, Edit, Delete, the Editing/Save control and Show/Hide QR/barcode when available. The Editing control becomes a Save icon in icon mode, retaining its save handler, validation, accessible Save changes name and tooltip. Do not restore Move up/down controls removed by Step 16; its drag handle keeps a consistent recognizable appearance and accessible name in both modes. The toggle itself retains a readable text label describing the available switch, such as **Use icons** / **Use words**; do not turn it into an unexplained icon.

Use small local SVG icons with no network dependency. Keep native button semantics and meaningful accessible names in both modes; SVG decoration is hidden from assistive technology. Provide descriptive hover/focus tooltips for icon-only controls. Keep disabled states, destructive-action distinctions, pressed/expanded state and Show-versus-Hide meaning clear. The preference changes presentation only, never action behavior, note data, copied text, code payloads or backup format.

Acceptance: toggling updates existing blocks immediately, newly added/imported blocks use the selected mode, and the preference survives reload independently of note content. Switching during editing, filtering or QR display preserves those states and focus. Test mouse and keyboard activation, accessible names, tooltips, disabled movement, Show/Hide transitions, narrow layouts and unavailable storage. Step 12 must extend this presentation to barcode controls when they become available.

Implementation: the header's Use icons / Use words button updates existing action buttons in place and stores the separate actionIconMode preference. Local SVGs have accessible action names and hover/focus tooltips. The edited card keeps its outline and accessible editing state, with Copy/Save/Cancel in the top row and no Editing badge. Filter exceptions retain a concise explanatory label. Delete/Cancel controls use red foregrounds on white surfaces in either mode; the Reorder handle retains its label. QR Show/Hide names, icons and expanded state update together. Drafts, filters, focus, visible QR canvases and note data survive presentation changes.

Validation: all 321 browser assertions plus actual downloaded JSON verification passed. Checks include word/icon Save validation, Cancel preserving the note, native Enter/Space activation, red-on-white controls, descriptive SVG buttons, Show/Hide QR decoding/state, draft/filter/focus preservation, reload/new/imported note presentation, 320px fit and simulated preference-write failure. Physical screen-reader and tooltip appearance review remain manual release checks.

### Step 16 — Drag-and-drop with a dotted destination placeholder

**Status:** Complete (2026-11-11). **Priority:** P1. Supersedes the Move up/down button layout previously requested in Step 14.

Scope: replace Move up / Move down buttons with drag-and-drop reordering and a clear drag handle on each block. While moving a block, insert an empty dotted-outline placeholder at the exact grid position where it will land on release. Size the placeholder to the dragged block, keep a distinct dragged-block preview, and update the insertion target as the pointer crosses neighboring cards. The placeholder must occupy layout space rather than merely decorating the hovered card. Distinguish its static empty dotted outline from Step 13's animated outline on the populated edited block.

Use insertion positions, not swaps, with consistent before/after behavior in one-, two- and three-column layouts. Support the first and last positions, unequal card heights, responsive row wrapping and scrolling near viewport edges. Save the new order only after a successful drop; cancel, Escape, pointer cancellation, releasing outside a valid destination or dropping in the original position must preserve the prior order and remove all previews/placeholders. Never persist placeholder state or duplicate the dragged block in storage/export. Freeze reordering while filtered or editing, with an understandable disabled handle state.

Accessibility and touch: use a focusable drag handle with an accessible name and concise instructions. Space/Enter on the handle picks up a block; arrow keys move its prospective position with the same dotted placeholder; Space/Enter drops and Escape cancels. Announce pickup, destination and completion via a live region, and retain focus on the moved handle. Support touch dragging through the handle while preserving normal page scrolling elsewhere. Text selection, links, chips, action buttons and QR controls must not start a drag. A completed or cancelled drag must not trigger the block's copy handler.

Acceptance: exercise real pointer dragging plus keyboard and touch paths, including movement in both directions, across rows, to first/last positions, past unequal-height blocks and during edge scrolling. Verify the dotted placeholder predicts the final position exactly. Reload/export must reflect only committed drops; cancellations and invalid drops leave the saved order unchanged. Test filtered/editing restrictions, deleted/imported collections, interruption cleanup, native keyboard focus, 320px layouts, no accidental copying and preservation of tag/link/QR behavior. Remove the old Move up/down controls and their obsolete tests only once these replacement interactions are verified; document any physical-device checks that remain manual.

Implementation: a dedicated Reorder handle uses pointer capture for mouse/touch, with a fixed dragged-card preview and an empty dotted placeholder occupying the prospective grid slot. Keyboard Space/Enter picks up/drops, arrows move by slot/row, and Escape cancels. Edge scrolling follows the pointer. Only successful drops write the new insertion order; invalid drops, cancellation, resize, lost capture and storage failures restore the original order. Handles are disabled while filtered/editing, and normal card contents never start a drag. Focus and live announcements follow reordering. No placeholder state enters stored notes or backups.

Validation: all 302 browser assertions and actual JSON download verification pass. Native browser-protocol mouse, touch and keyboard input covers one/two/three columns, cross-row moves, first/last placement, unequal-height cards, edge scrolling, outside and same-position drops, Escape/touch cancellation, focus, no accidental copying, filtered/editing restrictions, import interruption, 320px fit, simulated storage failure and reload persistence. Physical-device touch feel and screen-reader announcements remain manual checks.

### Step 17 — Compact popular tags with live counts

Refinement completed 2026-11-13: the strip measures available width and fits as many chips as possible instead of fixed three/five limits. **Show all tags** expands every tag with counts; an active overflow tag stays visible. Removed the tag-search field and note-search interface (superseding Step 23); Ctrl+F/Cmd+F remains browser Find. Counts and fitting update live. The following original implementation notes are historical where they describe fixed limits/search.

**Status:** Complete (2026-11-11). **Priority:** P1. **Dependencies:** Steps 7–8.

Scope: replace the filter dropdown with a responsive shortlist of clickable tag buttons showing each label and quantity, for example `Work (12)`. Count notes containing each case-insensitive tag once per note, across the entire collection rather than the filtered subset. Sort by count descending, then normalized label ascending for deterministic ties; retain a consistent display spelling. Recompute after save, tag edit, delete, clear and import without reload. Unsaved editor drafts do not change collection counts.

Clicking a tag filters matching notes; clicking it again clears the filter. Keep an explicit All/reset control and the existing per-note chip toggles. Show up to three frequent tags at widths of 640px or less, and five above that. Put the rest in a collapsed More tags panel with a search field; search can also find popular tags. If an active tag is outside the shortlist, show its pressed chip and count separately, so it remains visible when the panel is closed. Reset only when the selected tag no longer exists. Preserve the editing exception and distinct match count from Step 13. Announce count/filter changes accessibly without stealing focus.

Remove detected URLs from filter choices and matching logic entirely. Links remain displayed, clickable and available for their planned QR views; their bodies/payloads do not change. This supersedes dropdown/link-filter requirements in completed Steps 2, 7 and 8 and any earlier planned URL-filter checks. Do not rewrite historical completion reports; update current UI documentation/tests when implementing.

Acceptance: test zero through many tags, deterministic ties, casing variants, deduplication, live count/rank changes after mutations, active tags falling out of the responsive shortlist, less-common chip selection, tag removal, edits/imports and 320px layout. Counts must not shrink when a filter activates. No URL filter remains, while link opening, copying, editing highlights and QR behavior still pass their checks.

Implementation: a compact All/count button and muted frequent-tag chips replace the select menu. The strip shows three suggestions on narrow screens and five on wider screens. Additional tags live inside native More tags disclosure; its search supports case-insensitive Unicode matching and reports an empty result. A selected overflow tag remains separately visible. Counts use the entire saved collection and update after add/edit/delete/import/clear, not unsaved drafts. Responsive changes and native keyboard activation preserve relevant focus; a polite live result count announces filtering outcomes. No URL filtering remains, but detected links and QR views still work.

Validation: all 221 browser assertions and real downloaded JSON verification passed. Updated obsolete dropdown/link-filter checks and added ranking/tie/deduplication tests, global counts under filtering, collapsed overflow, search, responsive limits, active-filter retention, live mutation counts, draft isolation, native Enter/Space, 320px fit and zero-tag/clear cases. Existing edit exceptions, inline Editing-save validation, copy behavior, QR decoding and persistence checks also pass.

### Step 18 — Reuse a note color by clicking its HEX label

**Status:** Complete (2026-11-11). **Priority:** P1. **Dependency:** Step 10.

Scope: make each note's displayed HEX value a compact native button. Clicking it fills the note color picker and HEX input with that value through their existing synchronization/validation path. Do not enter edit mode, alter the source note, save any note, copy text or change the page-background picker. If the editor already contains a draft or an active edit, update only its selected color; apply it to that note only on an explicit Add/Save.

Acceptance: mouse, Enter and Space select the exact source color without scrolling or losing the current draft. Both picker/HEX fields update and any invalid draft HEX state clears. Stored blocks, tag filters, existing edit state and page background remain unchanged until the normal save action. Label remains readable, compact and explicitly named for assistive technology, for example `Use note color #123456`. Color-label clicks must not bubble into copying or initiate dragging.

Implementation: each HEX value is a compact native button with a descriptive accessible name and tooltip. It uses the existing color synchronization path to fill the note picker/HEX field and clear invalid draft color input. It does not focus the editor, scroll, enter edit mode, change the background, or save anything. Pointer presses and drag events on the color button are isolated from block dragging; clicks are isolated from copying. Drafts and active edits apply the chosen color only through the normal Add/Save action.

Validation: all 234 browser assertions and actual downloaded JSON verification passed. New checks cover native Enter/Space and clicks, picker synchronization, validation recovery, draft/filter/edit preservation, unchanged scroll and storage, no clipboard activity, drag prevention and explicit Add/Save behavior. Physical pointer dragging remains part of the existing manual release checks.

### Step 19 — Clearer import/export interface

**Status:** Complete (2026-11-11). **Priority:** P2.

Scope: group import/export behind one compact **Backups** entry point in the header, coordinated with Step 14's denser layout. Provide clearly labeled Export all notes and Import backup actions with short explanations. Export must always include the full saved collection, including filtered-out notes, and say that unsaved drafts are excluded. Preserve the compatible JSON backup shape; a date-stamped filename is an optional convenience.

Before replacing notes, parse and validate the selected file, show its filename and valid note count, and explicitly explain that import replaces the existing collection. Offer Cancel and a clear Replace confirmation, with an Export current notes action available before replacement. Validation errors must preserve stored notes and the editor draft. Cancel must retain the current UI state and allow choosing the same file again. Confirmed replacement follows existing edit/filter cleanup rules. Keep the interface local, keyboard accessible, and usable at 320px; use inline status rather than silent failures. Do not add cloud sync, accounts or automatic imports.

Acceptance: verify full-collection export while filtered and editing, preview counts, malformed JSON/schema rejection, cancellation, same-file retry, confirmed replacement, empty backups, storage failures and recovery messaging. Check keyboard focus when opening/closing the backup UI and protect unsaved drafts until replacement is explicitly confirmed. Continue actual downloaded-file verification in the isolated browser runner.

Implementation: a single Backups header button opens a native modal with Export all notes and Import backup actions. Validated files show their filename and note count before an explicit Replace all notes action, including empty backups. Cancel/Close/Escape discard the pending import and restore focus; file selection resets for same-file retries. Invalid files preserve the collection and draft. Replacement writes successfully to storage before changing the session or clearing the editor, so quota failures retain the preview for retry and offer export/recovery guidance. Export retains the existing compatible JSON format and full-collection behavior.

Validation: all 273 browser assertions plus actual downloaded JSON verification passed. New coverage checks modal focus, malformed input, filename/count preview, draft preservation, cancellation, same-file retry, simulated storage failure/recovery, empty replacement, 320px layout and native Escape dismissal. Existing filtered/editing export checks still pass. OS file-picker interaction remains a manual release check.

### Step 20 — Dismiss backups by clicking outside

**Status:** Complete (2026-11-12). **Priority:** P1. **Dependency:** Step 19.

Clicking the Backups backdrop closes the dialog, discards only the pending import preview, and returns focus to Backups. Retain notes, tags, filters and editor drafts. Require both pointer press and release outside the panel so dragging from inside does not dismiss it. Inside clicks, including empty panel space, must not close it. Preserve Close/Escape behavior and ignore late file reads after dismissal. Step 9 applies matching behavior to QR overlays.

Implementation: Backups tracks the primary pointer's press and release against the actual dialog bounds. A click or tap dismisses only when both occur outside; inside whitespace, cross-boundary drags and cancelled gestures leave it open. Dismissal consumes the click, invalidates pending file reads immediately, clears the import preview and restores focus to Backups without changing notes or editor state. Close and Escape retain their existing behavior.

Validation: all 330 browser assertions and actual downloaded JSON verification passed. Native mouse/touch checks cover inside whitespace, both cross-boundary drag directions, outside dismissal, touch cancellation, focus return, saved-note/draft/filter preservation and 320px layout. A controlled delayed file read verifies that closing and reopening cannot restore a stale preview. Physical-device touch testing remains a manual release check.

### Step 21 — Foreground surface color preference

Refinement completed 2026-11-13: compact presets **Classic**, **coffeeblocks**, **Midnight** and **Sage** set page, interface surfaces and the current note draft color with automatic contrast. Existing saved notes retain their colors; page/surface preferences persist. Covered by the 451-assertion regression run.

**Status:** Complete (2026-11-12). **Priority:** P2. **Dependency:** Step 10.

Add a synchronized color picker/HEX preference for foreground interface surfaces: header, editor and saved-notes container backgrounds. Keep existing per-note colors and page background independently configurable. Default to current white surfaces and persist in a separate preference key; do not change note backup data. Reuse automatic foreground contrast selection for text on those surfaces; explicitly style labels, links, borders, inputs and focus rings so inherited colors remain readable. Preserve red Delete/Cancel controls on readable button surfaces. Test dark/light colors, invalid HEX, reload and unavailable storage. Keep preferences grouped compactly rather than exposing another large permanent panel.

Implementation: a collapsed Colors disclosure groups page background and Interface surfaces picker/HEX controls. Surface color uses its own surfaceColor preference; the header, editor and saved-note containers inherit automatic black/white text. Inputs, error messages, focus rings and destructive controls retain readable surfaces. Per-note colors, page background and backup data remain independent. The popup clamps to its containing width on narrow screens.

Validation: all 414 browser assertions and actual downloaded JSON verification passed. Checks cover dark/light foreground contrast, helper labels, independent note/background data, invalid HEX, picker synchronization, reload, collapsed defaults, 320px expanded-panel geometry and simulated storage failure. Physical screen-reader and browser zoom checks remain manual.
### Step 22 — Brief in-block copy confirmation

**Status:** Complete (2026-11-12). **Priority:** P1.

After successful card-click or Copy-button copying, show “Copied!” as a non-interactive overlay centered inside that block for about 1.5 seconds. No layout shift; reset the timer for repeated copies and clear it on deletion/rerender. Keep an accessible live announcement. Clipboard failure must show an error, never a success overlay. Test concurrent copies on different blocks, repeated clicks, clipboard rejection, edited/filtered blocks and interaction with QR overlays. The overlay must not intercept clicks or initiate dragging.

Implementation: successful card or Copy-button actions show a centered, non-interactive Copied! overlay for 1.5 seconds alongside the existing accessible status announcement. Each card has its own resettable timer; rerenders clear feedback, and detached cards or superseded copy requests cannot display late success. Failed copies clear previous success feedback and retain the existing error message. Copied payloads and saved note data are unchanged.

Validation: all 339 browser assertions and actual downloaded JSON verification passed. Focused checks cover exact copied body, centered placement without layout shift, pointer-transparent feedback, independent/restarted timers, expiry, simulated clipboard rejection, filtered/editing cards with QR content, rerender cleanup and late clipboard completion after deletion. OS clipboard permissions remain a manual release check.

### Step 23 — Compact note search with Ctrl+F

**Status:** Superseded (2026-11-13), previously complete (2026-11-12). **Priority:** P1. **Dependency:** Step 17.

Removed at user request along with tag search. Tag chips provide filtering and Ctrl+F/Cmd+F uses native browser Find. The implementation and validation below describe historical behavior.

Provide an accessible compact search control that filters saved notes live by title, body and separate tags, case-insensitively. Ctrl+F (Cmd+F on macOS) opens/focuses this app search while the page is active; prevent the browser default only when the control can be opened. Escape clears/closes search and restores focus. Do not intercept shortcuts in an open modal. Combine search with the selected tag using AND, show result counts/empty state, and keep active edits visible as labeled exceptions. Disable reordering while search restricts the collection. Search is presentation state only: export still includes all notes. Test Unicode, clearing, keyboard access, filtered editing and no hidden-note loss. Offer a discoverable way to use browser Find if needed.

Implementation: the compact Search button reveals a labeled search field. Ctrl+F/Cmd+F opens and focuses it; repeating that shortcut in the field passes through to browser Find, with visible instructions. Live case-insensitive substring matching covers titles, bodies and separate tags and combines with the tag filter using AND. Counts and empty-state guidance update, active edits remain visible as exceptions, and search disables reordering. Escape/Close clears search and restores focus without changing drafts or tag selection. Modal shortcuts remain untouched; exports retain the full saved collection.

Validation: all 369 browser assertions and actual JSON download verification passed. New checks cover native Ctrl+F, simulated Cmd+F/browser-Find pass-through, Unicode, title/body/tag matching, AND filtering, typing focus, counts, editing exceptions/draft preservation, full export, empty results, clearing/reorder recovery, modal exclusions and 320px fit. Browser Find UI and physical macOS keyboard testing remain manual checks.
### Step 24 — Live density slider

**Status:** Complete (2026-11-12). **Priority:** P2. **Dependency:** Step 16.

Replace the waffle layout menu with a compact accessible range slider for columns, from 1 to a responsive maximum X determined by available width and a usable minimum card width. Changing columns adjusts row density live; retain the preferred value but clamp the effective columns on narrow screens. Migrate existing preferredColumns values, with no backup changes. Label the current effective column count, support keyboard arrows/Home/End, and use a single column at 320px. Cancel an active reorder before changing grid geometry. Test resizing, restored preferences, long content, QR overlays, enlarged rendering and reduced motion.

Implementation: a labeled native Columns range slider replaces the waffle menu and updates the grid on input. Its maximum derives from actual grid width, gaps and a 280px minimum card width; narrow layouts use one column. The saved-note section can expand across wide screens. The existing preferredColumns key retains the chosen value across temporary viewport clamping, with legacy values restored unchanged. A ResizeObserver updates limits without rerendering notes or QR views; geometry changes cancel active reordering. Native arrow/Home/End keys and the visible/accessible effective count work without animation.

Validation: all 390 browser assertions plus actual downloaded JSON verification passed. Coverage includes wide maximum above three, narrow clamping and restoration without overwriting preference, reload/legacy values, native Home/End/arrows, pinned QR preservation, drag cancellation without writes, long content and 200% CSS zoom. Existing reduced-motion checks remain passing; physical browser zoom remains a manual release check.
### Step 25 — Prioritize by P0–P99 tags

Refinement completed 2026-11-13: an **Other notes** separator spans the grid between visible priority notes and unranked notes. It appears only in Priority view when both groups are visible, respects tag filters and leaves saved custom order unchanged. Covered by the 451-assertion regression run. Search references below are historical; Step 23 has been removed.

**Status:** Complete (2026-11-12). **Priority:** P2. **Dependencies:** Steps 7, 16.

Use a compact top-right Priority toggle above the saved blocks. Custom arrangement is the default, including after reload. Priority mode changes only the displayed order, sorting separate metadata tags P0 through P99 numerically and case-insensitively; P0 is highest. Use the lowest number when several priority tags exist. Keep ties and unranked notes stable relative to custom order, with unranked notes last. Ignore malformed tags and body/title mentions. Keep tag/search filters functional in both views and restore custom relative order when toggled off. Preserve the established active-edit exception behavior.

The toggle follows Use icons / Use words with an accessible icon alternative and pressed state. Disable drag reordering only while priority view is active (in addition to existing edit/filter restrictions). Exports and storage retain custom order; no saved sort or Undo action is needed. Changing priority tags updates the derived view. This supersedes the earlier plan to persist a sorted collection or disable priority while filtering.
Implementation: the top-right Priority button sorts a temporary render sequence by each note's lowest valid priority tag, with saved array indices breaking ties. Toggling off restores custom order without any storage write. Priority state is session-only and defaults off. Filters/search and active-edit handling remain available; drag handles explain that Priority must be switched off to arrange notes. The button uses the shared SVG presentation and accessible pressed state.

Validation: all 401 browser assertions plus actual downloaded JSON verification passed. Checks cover numeric P0/P1/P9/P10/P99 ordering, multiple tags, stable ties, invalid/body-only priorities, combined search/tag filtering, filtered custom-order restoration, unchanged stored/export order, disabled dragging, icon presentation, native Space/focus, edited priorities and custom view after reload.


### Step 26 — Stationary editing and duplicate action

**Status:** Complete (2026-11-12). **Priority:** P1. Supersedes Step 13's temporary promotion and refines Steps 15/22.

Keep an edited note in its existing displayed position, retaining the dotted border. Preserve its position when it becomes a filter exception, and keep scroll stable through Edit/Save/Cancel. Remove visible Copied! feedback from the editor/status section; retain the brief in-block overlay and a separate visually hidden live announcement. Clipboard errors remain visible.

While editing, replace Copy with Duplicate (Dupe only if needed for space) and use a distinct duplicate-with-plus SVG icon in icon mode. Duplicate validates and creates a separate note from the current draft, inserted after the source in custom order, without overwriting the source. Keep the original edit/draft active and report success; failed validation or persistence must create nothing. Sorting/filtering remains derived from saved records. QR clicking continues to copy its represented payload. Test draft independence, saved order, filters/priority view, scroll, duplicate clicks, storage failure, and accessible word/icon controls.

Implementation: editing no longer promotes the note in the render sequence; the dotted outline and filter-exception label remain. During editing, Duplicate replaces Copy with a distinct plus/duplicate icon. It validates the current draft, writes the proposed collection before updating the session, inserts after the source in custom order, and preserves the original edit and draft. Copy success uses only the in-block overlay and a separate visually hidden live region; errors remain visible. Save/Cancel and duplication preserve scroll.

Validation: all 425 browser assertions plus actual downloaded JSON verification passed. Checks cover stationary display/filter exceptions, empty/invalid drafts, simulated duplicate storage failure, custom insertion order, unchanged original, independent later edits, retained focus/draft, filtered priority view, distinct icon/native Enter, hidden success announcement and existing scroll/QR behavior.
### Step 27 — Collapsible Connect Four beside the editor

**Status:** Stage 27A complete (2026-11-13); Stages 27B–C not started. **Priority:** P2. Selected by the user; inline panel supersedes the original subpage proposal.

Stage 27A: a header Connect Four button reveals a panel to the right of the submission box, reserving side space only while visible. Below 850px it stacks beneath the editor. Collapse preserves the board and pauses a pending CPU turn; reopening resumes it. Reload restores the saved round but keeps the panel collapsed. New game uses the shared words/icons preference and restarts with the selected difficulty. Changing difficulty during a round applies to the next game without resetting the current board.

Implementation: original local `connect-four.js` provides standard 7×6 gravity rules, four-direction wins, full-board draws and highlighted winning pieces. Column buttons support mouse/touch, native Enter/Space and arrow/Home/End navigation; symbols distinguish players without relying on color. Human plays first. Easy/Medium/Hard use progressively deeper, time-bounded CPU search with immediate win/block detection, in a Blob worker compatible with local files. A short bounded easy-search fallback handles unavailable workers. Restart/collapse cancels stale work. Hard is a heuristic opponent, not a perfect-play solver.

Moves, active difficulty and per-difficulty wins/losses/draws persist under a separate game key. Saved moves are replay-validated; invalid data recovers to a new game, storage failures are visible, finished games do not increment scores on reload. Scores/history are in a collapsed disclosure; resetting scores requires confirmation. Note drafts, saved notes and backup format remain independent. No external dependencies, video or wake-lock behavior added.

Future keep-awake integration is postponed with Step 28. If explicitly resumed, reuse its mechanism during play through an explicit toggle; verify actual idle behavior rather than relying on game animation. Gameplay and scoring work independently.

Validation: all **490 browser assertions** and actual downloaded JSON verification passed. Added direction/edge/gravity/draw fixtures, CPU immediate win/block checks at all levels, live CPU victory, worker fallback, desktop and 320px placement, collapse/resume, restart cancellation, score reset/cancellation, replay persistence, invalid storage, storage failure, icon mode, keyboard navigation and note/draft isolation. Physical touchscreen and screen-reader usability remain manual checks.

Stage 27B adds the requested “checkered columns disappear” variant. Before implementing it, clarify whether this means alternating columns, a checker-pattern of pieces, or periodic removal; define timing, gravity after removal, simultaneous wins and repetition/draw rules. Show the active rules and upcoming removal clearly. Keep statistics separate from standard play.

Stage 27C adds position analysis for the selected ruleset: distinguish proven win/loss/draw and exact moves-to-result from heuristic estimates, search-depth bounds, remaining empty cells and unknown results. Only claim perfect-play outcome/remaining turns when exhaustive search or a verified ruleset-specific solver proves it. Account for cycles/removal mechanics; a time-limited CPU estimate is not proof. Never label remaining empty cells as guaranteed turns remaining.

Optional variety proposal: a seeded “shifting board” mode announces a randomly selected column removal one turn ahead, with deterministic replay of the seed. This changes the planning problem and adds uncertainty; do not claim it makes the game mathematically unsolvable. Prototype and compare fairness, pacing and CPU handling before adopting it. Confirm whether the user wants randomness or a fully deterministic variant. Validate rules with hand-checked positions and independent win-detection tests before expanding AI strength.

### Step 28 — Keep awake toggle

**Status:** Superseded by Step 40 (2026-12-01). Originally postponed 2026-11-13; the user has now requested a Keep awake block. Retain the capability/background notes below, but use Step 40 for implementation and visibility rules.

Add one compact Keep awake toggle with word/icon presentation and a clear active state. Default off; start only on explicit activation, stop on toggle-off/page exit, and never change note or backup data. User request: an embedded video that is automatically muted and loops. Use a tiny bundled, original or freely licensed local video with `muted`, `loop` and `playsinline`; handle rejected playback without disrupting the app. No external video service, runtime download or proprietary dependency.

Recommended implementation: request the native Screen Wake Lock API when available, with the requested looping video as a best-effort fallback. Distinguish an acquired wake lock from fallback video playback; never claim that playback guarantees the device stays awake. Feature-detect support and context restrictions, handle rejection/release, and reacquire when the page becomes visible only if the user still has Keep awake enabled. Stop fallback playback when unnecessary or disabled. Keep status concise and expose unsupported/blocked states accessibly. This feature targets keeping the visible screen awake, not bypassing OS policy or guaranteeing background execution.

Acceptance: test on/off, acquired/released/rejected locks, visibility changes, playback rejection, no audio, looping, resource cleanup, keyboard access, word/icon state, offline use and unchanged notes. Physically verify idle-screen behavior in the intended regular and integrated browsers before claiming fallback effectiveness. References: [Screen Wake Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API) and [muted autoplay behavior](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay).

Review order: follow 35 → 30 → 31 below. Optional game variants/analysis remain unselected. Step 28 is postponed and Steps 4–6 are discontinued. When resumed, Connect Four may expose the same Keep awake toggle and reuse its implementation; an effective game-integrated solution is acceptable instead of a separate video-only experience. Game animation or CPU activity alone must not be treated as proof that sleep is prevented. Keep the capability usable without starting a game, and release it on game exit when the game owns the request. Test shared ownership so leaving the game does not release a separately enabled note-page wake lock.

### Step 29 — Edit individual components inside each block

**Status:** Complete (2026-11-16). **Priority:** P0. **Dependencies:** completed Steps 7, 10, 15, 26. Refines their interface without reopening historical completion statuses.

Scope (refined at user request, 2026-11-16): remove the shared top-of-page editing workflow. Edit opens inside the selected card, before its saved body so long notes do not bury the fields. Title, body and tags use separate visible text boxes. **Save text** commits all three together and concludes editing; Cancel discards the unsaved text draft. Color is a separate editing mode: selecting a color or entering a valid HEX value immediately saves only color. Done closes color editing; closing does not undo successfully saved color choices. This supersedes the original independent Save/Cancel-per-component proposal.

Keep one active block draft at a time. Switching between blocks, text/color modes or creation protects unsaved changes with Save, Discard or Keep editing. Validation and persistence failures retain the draft and prevent a save-and-switch. Duplicate uses the current grouped text draft plus the saved color, creates an independent block and leaves the original edit open. Native color picker input updates storage and card appearance without replacing the picker or stealing focus. Failed color writes preserve the saved color and retain the selected value for retry; invalid HEX never persists.

New block opens an on-demand unsaved draft card in the blocks section; Add saves it and Cancel removes only the draft. Reusing a note's HEX color saves immediately in active color editing, otherwise fills the creation draft or next block color. Preserve exact copied text, separate tags, backup shape/storage keys, safe rendering, offline use, filter exceptions, custom/priority order and disabled reordering while editing. Text saves refresh derived links/codes. Pinned overlays use normal flow during editing, leaving inputs accessible. Re-renders preserve focus, selection and scroll; successful text save returns focus to Edit without scrolling. Status announcements remain outside the hidden editor. The game remains in its utility panel; broader layout changes belong to Step 30.

Acceptance: verify a single Save text commits title/body/tags and closes editing, Cancel discards all three, empty-body/storage errors commit none, and color input saves immediately without changing text fields. Cover dirty switches, creation cancellation, duplicate success/failure, invalid HEX, color storage failure/retry, filtered/priority views, keyboard controls, exact copy payloads, focus/caret/scroll retention and 320px overflow. Preserve coverage for existing codes, pins, backups and game behavior.

Validation: **522 browser assertions** and actual downloaded JSON verification passed in the isolated Chrome runner. Focused editing tests cover grouped saves and cancellation, immediate picker/HEX persistence, native picker identity/focus retention, invalid input, storage failures/retry, protected transitions, duplicate isolation, creation, filtering/resizing and reload. Existing end-to-end coverage includes icon/native-keyboard saves, codes/pins, imports/exports, ordering, scrolling and Connect Four. Native clipboard permissions, physical touch and screen-reader usability remain manual checks; integrated visual review remains Step 31. Implementation branch: `feature/in-block-component-editing`.

Block-fill refinement (2026-11-16): requested for individual blocks only. Color editing now offers Solid, Smooth gradient, Dithered and Halftone dots (windshield-style dot fade), with two to four native color pickers and a live preview. Stops run left to right; adding/removing stops and changing style or color saves immediately for existing notes. New-block fills remain drafts until Add. Patterns are deterministic local SVG/CSS with no external images or dependencies. Opaque content surfaces preserve readable text across arbitrary palettes. Page/interface Colors settings are unchanged.

Persistence retains the existing `color` fallback and storage key; non-solid notes add optional `fill: { style, colors }` metadata. Import validates the style and two-to-four six-digit HEX values; old backups still work. Text saves, duplication, reload and backups preserve the fill; Solid removes it. Invalid palettes or failed writes do not replace saved data, and failed color/style changes can be retried through protected transitions. Older app versions can display the first color but will not preserve the new fill metadata when resaving.

Fill validation: **551 browser assertions** and actual downloaded JSON verification passed, including a patterned note hidden by the active filter in the downloaded backup. Focused checks cover all styles, browser decoding of generated SVG, four-color limits/removal, immediate saves, picker focus, readable content surfaces, 320px controls, storage failures/retry, failed Solid recovery, import validation, reload, creation, text saves and duplicate isolation. Physical native color-dialog interaction and subjective visual review remain manual checks.

Pattern resize/direction refinement (2026-11-17): fixed transparent bands caused by SVG aspect-ratio letterboxing as card dimensions change. Pattern tiles now stretch to their assigned size, have an opaque base and crisp dither edges; halftone tiles include neighboring dot rows for seamless repeats. Two accessible arrow buttons select horizontal (↔, left to right) or vertical (↕, top to bottom) progression for all three gradient styles. Direction saves immediately, survives reload/import/duplication, and defaults to horizontal for existing fills. Unknown directions are rejected on import. Vertical patterns repeat across the width while spanning the full card height; horizontal patterns repeat down the height while spanning its width.

Validation: 568 isolated browser assertions and actual downloaded JSON verification passed. New pixel-level SVG raster checks verify opaque coverage at 137px, 281px and 743px in both directions for dithering and dots. Additional checks cover exactly two direction choices, smooth-gradient direction, immediate persistence and invalid-direction rejection; existing fill reload/backup/duplicate tests now exercise vertical fills. Physical native color-dialog interaction and subjective visual review remain manual checks.

Diagonal direction refinement (2026-11-17): at user request, expanded the direction controls from two to four with ↘ (top-left to bottom-right) and ↗ (bottom-left to top-right). Smooth, dithered and halftone fills support both diagonals. Diagonal patterns cover the entire rectangular card without repeating strips; settings save immediately and persist through existing backup/reload/duplicate flows. Added four brief future-feature prompts to `prompts.txt`; these were initially unselected ideas; the 2026-11-17 plan above now selects reversal and excludes pattern fine-tuning.

Validation: 584 isolated browser assertions and actual downloaded JSON verification passed. Diagonal raster coverage is tested at three rectangular sizes for both pattern types, plus direction selection, correct smooth-gradient corners, persistence and existing 320px layout coverage.

### Step 30 — Minimal banner and unified blocks workspace

**Status:** Complete (2026-11-18). **Priority:** P0. **Dependency:** Step 29.

Scope: make the saved-blocks section use the available page width and most of the initial viewport height. Reduce outer padding and redundant surfaces/gaps while keeping cards readable and actions accessible. Use normal document scrolling; avoid a fixed-height grid or nested scroll panes. Keep the banner to a compact CopyBlocks identity and a small utilities entry point for Backups and Connect Four. Put Clear All in a clearly labeled collection-actions disclosure within the blocks section, retaining its confirmation behavior.

Inside the blocks section, group **New block**, tag filters/active filter/count, **Columns**, **Priority**, **Use icons / Use words**, and **Colors** into a compact responsive toolbar. Keep the view controls beside filters on wide screens; wrap into logical rows on narrow screens without hiding the active filter or essential actions. Appearance details can remain a disclosure. Preserve existing preferences, adaptive column limits, tag overflow behavior, contrast and reduced-motion support. Update empty-state instructions to point to New block.

Decouple Connect Four from the removed editor workspace: retain its collapsed-by-default utility panel and game state, opening above the blocks workspace on all screen sizes. Its closed state must reserve no grid space. This is relocation only; do not implement Stages 27B–C or Step 28.

Acceptance: at 1200×800 and 1920×1080 with saved notes and utilities closed, the first card row begins within the top 160px and blocks use the available width with modest gutters. At 320px and 768px, controls wrap without horizontal page overflow, clipping or inaccessible actions. Verify long titles/text/tags, dense columns, expanded component fields, appearance settings and the open game panel. Record before/after screenshots at matching sizes; confirm the default view has no top editor and no large banner. Update README usage to match the delivered behavior.

Implementation: compact CopyBlocks identity plus a Utilities disclosure for Backups and Connect Four. New block, filters, Priority, Columns, words/icons, Colors and a Collection actions disclosure now share the blocks toolbar. Clear All retains confirmation. Reduced page/section gutters and grid spacing bring the first row upward while retaining normal document scrolling. The game now belongs to the blocks workspace, opens above the collection on every screen size in a panel capped at 380px; closed state reserves no space.

Validation: **753 isolated browser assertions** and actual downloaded JSON verification passed. New checks cover toolbar ownership, 1200px/1920px first-row and width targets, 768px/320px overflow, Colors panel bounds, compact header, disclosed collection actions, and game above the grid. Existing checks cover editing, long content, density, filters, keyboard/focus, confirmations, backup dialogs, opacity and game state. The tag visibility assertion now accepts the selected tag in either visible strip position instead of requiring an overflow chip.

Visual review: matching before/after screenshots at 1200×800, 1920×1080, 768×1024 and 320×800 are in `tests/artifacts/step30-{before,after}-{width}.png`. Reviewed all after sizes and the desktop baseline: first row moves from 200px to 150px; desktop section width leaves only page gutters and the native scrollbar. Reproduce after capture with `tests/run-browser-tests.ps1 -CaptureWorkspaceReview after`. Step 31 remains the integrated release gate; no commit or push performed.

User correction (2026-11-18): Connect Four stays above the blocks at every viewport size, in both document and visual order. Its collapsed state reserves no space. The regression suite verifies this placement at 1200px, 768px and 320px.

### Step 31 — Validate and finish the interface rework

**Status:** Complete (2026-11-18). **Priority:** P0 — release gate. **Dependencies:** Steps 29–30 and 32–35.

Scope: run the full regression harness in its isolated browser profile and complete integrated visual/interaction review. Preserve behavior-based checks; replace obsolete global-editor/layout assumptions rather than deleting feature coverage. Fix rework regressions before marking this step complete. Tests for individual changes belong in Steps 29–30 as well; this final step verifies their integration.

Editing-session correction requested 2026-11-18 (implemented):

- **Cancel editing and Escape must undo the active block-edit session.** Capture the block's original title, body, tags and complete appearance when Edit opens. Cancel restores those values, including colors, fill style, orientation and opacity, even when color changes have already auto-saved. Switching between Text and Color must not reset that original snapshot. New-block cancellation discards the entire creation draft.
- Preserve immediate color application and automatic persistence while editing, but treat these writes as reversible until the session concludes. Closing a native color picker is not acceptance of the whole edit. **Save text** and **Done** explicitly accept the session and close it. A save used only to switch components must not end the session or reset its cancellation baseline. An explicit Save when leaving for another block accepts; Discard restores the original session before continuing; Keep editing preserves it. Include auto-saved appearance changes when deciding whether a departure needs this choice.
- **Escape cancels the active edit interface**, with the same rollback as Cancel and focus returned to the block's Edit button (or New block for creation), preserving page scroll. Handle the unsaved-changes dialog consistently: Escape cancels the edit and abandons the pending navigation, rather than silently keeping the draft. Give nested native pickers/selects and unrelated modal dialogs their own dismissal first; do not also cancel an underlying block from the same consumed key event. Escape in page/interface Colors closes that disclosure; its existing preference-saving behavior is separate from a block-edit session. Drag cancellation retains priority while dragging.
- Restore only fields owned by the edit session; do not overwrite unrelated blocks, ordering, or independently changed code settings. Persist rollback before closing. If storage restoration fails, keep the editor and original snapshot available, report the failure, and allow retry. A completed session or page reload ends this in-memory cancellation scope; this is not persistent Undo history.
- Add behavior checks for text-only, color-only and mixed edits across component switches; all palette properties; Cancel and native Escape; Save text/Done acceptance; navigation Save/Discard/Keep; new-block drafts; native-picker dismissal limits; focus/scroll; failed rollback/retry; and unchanged unrelated notes. README now explains reversible automatic color saves; the implementation and new checks are recorded below.

Acceptance: cover create/edit/component save/cancel/duplicate, unsaved-draft transitions, filters and counts, priority ordering, drag/drop, exact clipboard payloads, color reuse/preferences, QR/barcode refresh and pinning, backup/import/export and real reload persistence. Include simulated storage/clipboard failures and actual downloaded JSON verification. Verify keyboard-only operation, visible focus, accessible labels/status, icon mode, reduced motion, mobile wrapping and game-panel isolation. Perform visual review at the Step 30 viewport sizes and verify the space targets. Record actual results and remaining manual limitations; do not inherit the previous assertion count as evidence of new validation. Mark the overall rework complete only when all approved steps pass.

Implementation: the editor snapshots only title/body/tags and appearance when Edit opens. Cancel restores those fields transactionally before closing; failures retain the original snapshot and editor for retry. Save text/Done accept the session, while component transitions keep the cancellation baseline. Leaving an auto-saved appearance change now offers a whole-session Save/Discard/Keep decision. Native Escape cancels text/color/creation edits and the unsaved-changes dialog; unrelated modal dismissal, QR dismissal and drag cancellation take precedence. The page/interface Colors disclosure closes independently. Duplicate records, other notes, ordering and independently changed code settings are preserved by rollback.

Validation: **770 isolated browser assertions** and actual downloaded JSON verification passed on the final implementation. Seventeen new checks cover mixed-session restoration, complete appearance restoration, failed rollback/retry, departure decisions, Done/reload, Save text acceptance, native Escape from numeric input and dialogs, creation cancellation, focus, duplicate isolation and independent pinned-code changes. Updated the obsolete expectation that Cancel keeps auto-saved colors. Existing checks exercise keyboard/scroll, filtering, density, long content, clipboard failures, dragging, codes, backups, opacity and Connect Four isolation.

Visual review: refreshed default workspace captures at 1200×800, 1920×1080, 768×1024 and 320×800 (`tests/artifacts/step30-final-*.png`) plus integrated color editing with the game above the blocks at desktop/mobile (`tests/artifacts/step31-edit-game-*.png`). Controls remain readable, narrow layouts fit, and the closed-game first row retains the 150px desktop target. Reproduce using `tests/run-browser-tests.ps1 -CaptureWorkspaceReview final` in the isolated profile. OS-native color-picker dismissal, actual system clipboard permissions, physical pointer/device behavior and real storage exhaustion remain manual checks; simulations and browser-dispatched keyboard input do not claim to validate those OS interactions. The local rework is complete; no commit, push or deployment performed.

Orientation label refinement (2026-11-17): removed the instructional direction reminder and placed a visible **Orientation** label above the four arrow buttons, also used as their accessible group name. All 584 existing browser assertions and actual downloaded JSON verification passed after the label change. Rendering, palette layout and opacity improvements below remain planned.

### Step 32 — Render fills at the actual block size

**Status:** Complete (2026-11-17). **Priority:** P0. **Dependency:** Step 29 and its existing fill/orientation refinements.

Scope: replace stretched square/strip patterns with output derived from the rendered block's actual width and height. Maintain round halftone dots and consistent texture spacing in CSS pixels across horizontal, vertical and both diagonal orientations. Account for device pixel ratio when rasterizing. Use measured-size rendering for the preview too; do not enlarge a small preview texture to cover a full card. Keep smooth gradients native where practical.

Observe size changes from Columns, viewport resizing, editing and content changes. Coalesce regeneration to animation frames, reuse unchanged outputs and release resources/observers for removed blocks. Do not create resize feedback loops, move focus, rewrite storage during resizing, or lose unsaved text/color drafts. Keep rendering local and deterministic.

Acceptance: compare wide, tall and square blocks, narrow/mobile layouts, zoom and multiple pixel ratios. Verify complete coverage with no bands/seams, round dots rather than stretched ellipses, consistent pattern density and correct corner progression in all orientations. Add measured geometry/pixel checks and inspect exported screenshots at representative aspect ratios; alpha coverage alone is insufficient evidence of visual quality. Exercise repeated resizing on a large collection and record responsiveness/resource limits.

Implementation: `block-fills.js` now generates full-size SVG geometry for each element's measured padding box, including fractional CSS pixels. Dots use an 8px grid and circular SVG primitives; dithering uses a consistent 2px grid in every orientation. Native smooth gradients are unchanged. SVG stays vector through browser zoom/display-density rasterization, without stretching a fixed source or repeating tiles. ResizeObserver queues updates into animation frames; unchanged sizes/fills are reused, removed elements are unobserved and pending work cancelled. The shared generated-image cache is limited to 24 entries and approximately 4 MiB of UTF-16 image strings. The renderer yields between elements after roughly 8ms of work; a single very large block can exceed that budget.

Validation: **603 browser assertions** and actual downloaded JSON verification passed. New tests verify exact dimensions at wide, tall, square and fractional sizes; isolated-dot pixel proportions at 1×/2× raster scales; CSS zoom; preview sizing; unchanged-output reuse; removal/clear cleanup; and no storage writes during rendering. Existing coverage retains all orientations, multi-color fills, gap checks, drafts/caret, narrow layouts, backup/reload and code behavior. A 60-block mixed-pattern collection plus three resize passes completed in approximately 0.66–0.73 seconds across two runs on the test machine (timing is environment-dependent, not a performance guarantee). Very large individual cards remain more expensive; no worker or viewport-only rendering is claimed.

Visual review: inspected [wide/tall/square dot and dither comparisons](tests/artifacts/step32-fill-review.png), exported with `tests/run-browser-tests.ps1 -CaptureFillReview`. The left side reconstructs the previous stretched fixed-square geometry; the right side uses measured output. Round dots and even spacing are retained across aspect ratios, with no letterbox bands. The remaining repetitive texture and transition design are intentionally Step 33. `tests/fill-visual.html` reproduces the review without touching note storage. Physical display-density/device checks remain manual.

### Step 33 — Improve dithering and windshield-style halftone

**Status:** Complete (2026-11-17). **Priority:** P0. **Dependency:** Step 32.

Scope: replace coarse checker-like diagonal dithering with a finer, less repetitive distribution (evaluate deterministic blue-noise or error-diffusion sampling). Improve halftone spacing and dot-radius progression to create a smooth windshield-style fade into solid color. Preserve two-to-four colors, all orientations, current saved palettes and automatic color saving. Keep Smooth, Dithered and Halftone recognizable; use migration/defaults if the internal renderer changes.

Use curated internal defaults. **Do not add pattern-size, pattern-strength, grain-density or gradient-stop-position controls.** Opacity in Step 35 is explicitly approved and separate from these skipped fine-tuning options. Extra themed presets are not in scope.

Acceptance: inspect side-by-side before/after screenshots on wide/tall/square blocks at normal viewing size and zoom. Check banding, repetitive grids, visible pixels, color transition continuity and dot shape across every orientation and multi-color transitions. Verify deterministic output, offline use, stable text contrast and unchanged saved text/tags. Record the chosen technique and visual evidence rather than claiming improvement from gap tests alone.

Implementation: Dithered now uses 1px serpentine Floyd–Steinberg error diffusion with small deterministic coordinate-based threshold jitter, replacing the repeating Bayer screen. It preserves local color coverage while reducing regular grids; it is not labeled blue noise. Halftone uses a staggered 8px-by-7px lattice of circular dots, capped at 3.4px radius so they stay separated. Eased dot growth combines with a delayed base-color gradient, allowing dots to merge visually into the next solid color without the old star-shaped holes. Smooth gradients are unchanged. Saved style names, palettes, orientation and backup schema remain compatible; no new controls or presets were added.

Validation: **629 isolated browser assertions** and actual downloaded JSON verification passed. New tests check target dither coverage across eight bands, lack of the old eight-pixel repeat, deterministic regeneration after cache eviction, and staggered/non-overlapping dots with continuous multi-color bases in every orientation. Existing tests cover round dots at two raster scales, actual-size resizing, saved data/draft isolation, contrast and offline functionality. The 60-block initial-render/three-resize workload took approximately 1.31 seconds on this machine; finer 1px grain costs more than Step 32's 2px screen and very large blocks remain more expensive.

Visual evidence: inspected [Step 33 before/after comparison](tests/artifacts/step33-pattern-review.png) on wide/tall/square shapes, all four orientations, four-color transitions and 200% zoom. The reference is a preserved Step 32 renderer loaded only by review fixtures. New dithering has finer grain without the obvious repeating screen; halftone keeps round dots and a softer fade into solid color. Fine grain remains visible at magnification by design. Reproduce with `tests/run-browser-tests.ps1 -CapturePatternReview`; native display/device review remains manual.

User review / dither rollback (2026-11-17): the error-diffused dither was rejected. Restored Step 32's exact two-CSS-pixel Bayer rendering, retaining measured dimensions, all orientations, saved palette compatibility and resize fixes. The improved staggered halftone remains. The implementation/visual evidence above documents the earlier proposal, not the current dither. Regression comparisons against the preserved Step 32 reference verify exact generated output in all four orientations with two- and three-color palettes.

### Step 34 — Compact palette reversal and color ordering

**Status:** Complete (2026-11-17). **Priority:** P1. **Dependency:** Step 33.

Scope: label the primary picker **Color 1** and add one shallow, full-row reverse/swap button directly below it. With exactly two colors, the vertical order must be **Color 1 → swap button → Color 2**, with Color 2 directly under the button. Keep Fill style and Orientation outside this stack so they do not interrupt it. Use a swap-arrow icon with an accessible name/tooltip, minimal vertical padding and a usable keyboard/touch target. Do not turn the button into a large panel.

For two colors, exchange Color 1 and Color 2. For three or four colors, reverse the full stop sequence; retain the same button position between the first and second picker, followed by the remaining pickers. Swap entire color-stop values, including opacity once Step 35 lands. Hide the action for Solid. Update pickers, HEX values, preview and stored fill together; preserve orientation and text fields. Existing blocks save immediately; creation remains a draft until Add. Failure retains the last saved fill and a retryable draft.

Acceptance: two swaps restore the original palette, reversing three/four colors gives the exact inverse order, and selection/keyboard focus remain usable. Verify creation, saved blocks, storage failures, reload/backup and all orientations. Inspect the requested vertical arrangement at desktop and 320px, including the flat button's hit target and lack of overflow.

Implementation: moved Fill style and Orientation above the palette stack. The primary picker is labeled Color 1, followed by a full-width 28px-high ⇅ button, then Color 2 directly below; additional colors follow. The static button retains keyboard focus while dynamic picker rows refresh. It reverses the complete two-to-four-color array, synchronizes primary HEX/picker and subsequent picker values, refreshes the preview and saves existing blocks immediately. Solid hides the button. Creation remains unsaved until Add; invalid HEX blocks reversal; failed persistence retains the saved palette and a retryable reversed draft. Opacity values do not exist yet; their reversal belongs to Step 35.

Validation: **668 isolated browser assertions** and actual downloaded JSON verification passed. New coverage checks two/three/four-color reversal, swap-twice identity, native Enter/Space, focus, all orientations, unchanged text/tags, invalid HEX, storage failure/recovery, reload/import, Solid visibility, draft creation and 1200px/320px layout geometry. Inspected [desktop and narrow editor screenshots](tests/artifacts/step34-palette-review.png): Color 1 → shallow full-width swap → Color 2, with no overflow. Reproduce only in the isolated runner using `-CapturePaletteReview`; the fixture replaces test notes. No commit or push performed.

Compact color-editor refinement (2026-11-18): completed the follow-up request. Color labels/pickers/HEX inputs share one non-wrapping row; redundant HEX text is visually hidden, and editors at 300px or narrower visually hide color/style/orientation labels while preserving associated labels, accessible names and tooltips. Remove actions use a compact × with a descriptive accessible name. All secondary colors now have editable HEX fields with six-digit validation, normalization, picker synchronization and immediate persistence. Incomplete secondary HEX participates in dirty-draft protection and blocks swaps, mode changes and saves instead of being silently discarded. Storage failures retain a retryable draft. Removed the separate live fill-preview DOM and update work; the saved block shows applied appearance directly.

Validation: **679 isolated browser assertions** and actual downloaded JSON verification passed. Added checks for editable Color 2–4 HEX, invalid-input protection, storage failure/retry, one-line rows at narrow width, retained accessible names and absence of the preview box. Reviewed the updated [desktop/320px screenshot](tests/artifacts/step34-palette-review.png). These refinements are local and uncommitted; Step 35 opacity remains next. Do not reintroduce a separate fill-preview box in later steps.

### Step 35 — Per-color opacity

**Status:** Complete (2026-11-18). **Priority:** P1. **Dependencies:** Steps 32–34.

Scope: add a compact **Opacity** control to each color picker, including Color 1 in Solid mode. Prefer a separate 0–100% slider with a readable/editable numeric value so the feature does not depend on native color-dialog alpha support. Default existing colors to 100%. Apply opacity to the fill colors only, never CSS opacity on the whole card; title/body, tags, editor, controls and QR/barcodes remain fully opaque. Transparent areas reveal the existing blocks-section surface without changing global appearance settings. Show transparency on the block itself against that same surface and keep labels readable; do not add a separate preview box.

Interpolate color and alpha consistently in Smooth, Dithered and Halftone styles without unintended dark fringes. Save valid changes immediately for existing blocks; preserve creation drafts, focus and storage-failure recovery. Extend stored appearance metadata with validated optional per-color alpha, keeping existing HEX values/storage keys and legacy opaque backup compatibility. Explicitly define import defaults and reject malformed, out-of-range or mismatched alpha entries. Duplicate, color reuse and palette reversal must carry each color's opacity with it. Older versions may fall back to opaque colors; document that limitation.

Acceptance: verify 0%, intermediate and 100% alpha, mixed transparent/opaque stops, two-to-four colors, Solid and every pattern/orientation, and different interface surface colors. Check composited pixels and visually inspect transitions; text and code contrast must not fade. Cover swap-twice identity including alpha, import/export/reload, invalid backup data, storage failure, keyboard use and 320px layout. This step completes only after opacity is verified throughout the existing appearance workflow.

Implementation: each color now has a compact Opacity slider and numeric percentage beneath its picker/HEX row. Existing blocks save valid input immediately without replacing the focused input; new-block cards preview appearance without persisting until Add. Transparency is applied only to backgrounds, with opaque content surfaces. Native smooth gradients use alpha-bearing stops. Transparent dithering paints mutually exclusive cells, and transparent halftone masks its base underneath circles to avoid stacking translucent stop colors. Fully opaque fills retain the restored Step 32 dither output exactly.

Persistence: optional `colorOpacity` and matching `fill.opacities` values are finite numbers in [0, 1], defaulting to 1. Import rejects malformed/out-of-range arrays and conflicting primary alpha. HEX values and storage keys remain unchanged; all-opaque metadata is omitted. Reversal carries alpha with each stop; duplicate, color reuse, creation, reload and backup import preserve it. Old clients may ignore alpha and display opaque colors.

Validation: **732 isolated browser assertions** and actual downloaded JSON verification passed. New checks cover Solid 0/intermediate/100%, slider recovery of incomplete numeric drafts, failed persistence/retry, creation preview/save, duplicate/reuse, 2–4 stop reversal/reload, malformed imports, transparent and half-alpha dither/dot pixels in all orientations, native smooth alpha stops, opaque content surfaces, keyboard adjustment and 320px fit. Existing regression checks retain opaque pattern identity and QR/barcode behavior. Reviewed [desktop and 320px opacity screenshot](tests/artifacts/step35-opacity-review.png), generated with `tests/run-browser-tests.ps1 -CaptureOpacityReview`; native-device review remains manual. Changes remain local and uncommitted. Step 30 is next.

### Step 36 — Text directly on fills and selectable text color

**Status:** Complete locally (2026-11-30). **Priority:** P0. **Dependency:** merged Steps 29–35.

Deliver together: remove the white backplates behind block titles, body text and detected-link content on patterned or translucent fills, and provide an explicit text-color control. Content renders directly over the selected block fill. This overrides the earlier readability treatment; do not silently restore white rectangles for low-contrast palettes. Preserve surfaces for interactive controls, tag chips, the editor and QR/barcodes, where those surfaces serve interaction or code scanning rather than backing prose.

Proposed controls: one **Text color** setting in each block's Color editor, separate from the fill's Color 1/2/etc. Offer **Auto** and **Custom**, with a native picker and editable HEX for Custom. The selected foreground applies consistently to title, body and detected links; keep links underlined. Auto is the default for legacy notes and chooses a readable light/dark foreground based on the fill and composited interface surface. Patterned backgrounds can contain both light and dark regions, so Auto cannot guarantee contrast everywhere; Custom remains the user's final choice. Text stays fully opaque; no additional text-opacity control or per-field color controls in this step.

Integrate text color into the existing reversible edit session: valid choices apply/save immediately; Cancel/Escape restores the original text color alongside text and fill settings; Done/Save text accepts it. Add optional validated appearance metadata, treating an absent override as Auto. Preserve it across duplication, reload and backup import/export. Fill reversal and fill-color reuse do not change the chosen text color. Page/interface colors remain separate. Older app versions may ignore the custom foreground; document this compatibility limit.

Acceptance: verify no prose backplates for Solid/Smooth/Dithered/Halftone, every orientation, two-to-four colors and transparent stops. Review light/dark/mixed fills on different interface surfaces, Auto/Custom/reset-to-Auto, editable HEX and invalid input, whole-session rollback, failed persistence, duplication and backup round trips. Keep code backgrounds/scanning and editor/control contrast intact. Review 320px, 768px and desktop layouts and run the full regression harness. Update README with actual behavior and limitations.

Implementation: removed patterned-block prose surfaces. Added Text color Auto/Custom in the existing Color editor, with a validated native picker and editable HEX. Custom foreground applies to title, body and detected links; links retain underlines. Auto chooses black/white using a segment-weighted palette average composited over the current interface surface, and refreshes when that surface changes. Mixed patterns can still contain low-contrast regions; Custom is never overridden. Editor, button, tag and code surfaces remain independent.

Persistence: optional canonical six-digit `textColor` is part of the edit-session snapshot and validated backup data; absent means Auto. It survives duplication, Add, reload and backup import; Cancel/Escape restores it. Invalid input and failed writes retain a retryable draft. Fill swaps and fill-color reuse leave it unchanged. Updated README with behavior and legacy-client limits.

Validation: **808 isolated browser assertions** and actual downloaded JSON verification passed. New coverage includes Auto/Custom/defaults, HEX validation, failed writes, whole-session Cancel/Escape, reset to Auto, reload/import, duplicate/creation, invalid backups, all pattern orientations without backplates, surface-dependent Auto and unchanged Custom, code surfaces, and 1200px/768px/320px layout. Reviewed [desktop and 320px foreground screenshot](tests/artifacts/step36-text-color-review.png), reproduced with `tests/run-browser-tests.ps1 -CaptureTextColorReview`. Native OS picker behavior remains a manual check. Changes are local and uncommitted; Step 37 has not begun.

### Step 37 — Connect Four as a block with a filter-list toggle

**Status:** Complete locally (2026-11-30). **Priority:** P0. **Dependency:** Step 36.

Move the existing game into the saved-blocks grid as a dedicated game card. Add a **Connect Four** toggle immediately next to **Priority** in the filter/view toolbar, with a clear pressed state and accessible name. The button shows/hides the game; it does not apply a note filter. All existing controls must compose: multiple selected tag filters, Priority ordering and visible Connect Four can remain active together. Toggling any one must not clear or reset the others. Multiple tag chips must be selectable simultaneously (confirmed 2026-11-30). Use AND matching by default: show notes containing every selected tag. Each chip toggles independently; All clears only selected tags, leaving Priority and game visibility unchanged. Keep selected chips visible outside collapsed tag overflow, retain global tag counts, and show a clear empty state when the combination matches no notes. No additional AND/OR mode selector in this step. Remove the duplicate Utilities entry. Keep a collapse action inside the game card, synchronized with the filter-list toggle.

Proposed placement: the game occupies the first grid position when visible, keeping it at the top of the collection. It uses one normal column, grows vertically as needed and stays usable at the narrowest supported card width. It remains visible when tag filters or Priority change. Do not make it draggable or assign note tags/priorities. Note order remains unchanged, note counts exclude the game, and note reordering skips the game slot. Hidden state takes no grid space. Default to hidden for existing users, remember an explicit visibility choice locally, and preserve the current game/scores/difficulty when hiding or showing it.

Keep the game model and storage separate from text notes. Exclude it from note copy, duplicate, delete, import/export and Clear All; Clear All continues to mean notes. Game score reset and New game retain their existing controls. Grid rebuilding, filtering, note editing, importing and density changes must not recreate or reset the game, duplicate listeners or lose CPU-turn state. Hiding cancels pending CPU work safely; showing resumes as appropriate. The toggle must not discard an active note draft or move its caret. Restore focus to the toggle when collapsing from inside the game.

Acceptance: verify grid placement and no empty hidden slot; toggling with mouse/keyboard; pressed/expanded state and focus; visibility preference/reload; multiple-tag AND matching + Priority + game visibility together, independent chip removal, All reset isolation, selected-tag overflow, zero-match combinations, note counts and empty collections; drag/drop indices; new/edit drafts; clear/import/export isolation; preserved game state and CPU cancellation/resume. Review 320px, 768px and desktop densities with long notes and expanded editors. Run the full regression harness and update README/roadmap after delivery. No new game modes, AI changes or generic block-type framework are included.

Implementation: the existing game DOM now remains in the first grid slot while note rendering replaces only note elements. The adjacent Priority/Connect Four controls are independent; visibility has its own local preference, defaults to hidden, and is reflected by pressed/expanded states. Collapse returns focus to the toggle, pauses CPU work and retains the round. Game moves/scores, note data and visibility use separate storage. The game is excluded from note counts, filters, reordering, Clear All and backups.

Tag selection now uses a set and AND matching across selected chips, including chips on notes. All clears only that set. Priority sorts matching notes; zero-match combinations show an explanatory empty state while the visible game remains available. Selected tags outside the suggested strip remain visible and can wrap on narrow screens; global tag counts are retained. Missing tags are pruned when the collection changes. Draft values/caret and the game board survive note/filter rebuilds.

Validation: **832 isolated browser assertions** and actual downloaded JSON verification passed. New coverage checks toggle placement/native activation, multiple tags + Priority + game together, independent chip removal, All isolation, zero matches, selected-chip visibility, draft caret preservation, game DOM identity, paused/resumed CPU work, visibility reload/failure, Clear All/import isolation, one-column sizing at 1200px/768px/320px, and keyboard note reorder with the game visible. Updated legacy single-tag, hidden-on-reload and DOM-index assumptions while retaining their feature coverage. Reviewed [combined-controls desktop/mobile screenshot](tests/artifacts/step37-game-block-review.png), reproducible with `tests/run-browser-tests.ps1 -CaptureGameBlockReview`. Physical device/OS interaction remains a manual check. No commit or push performed.

Connect Four icon refinement (2026-11-30): the toolbar toggle now follows Use icons / Use words through the shared action renderer. Icon mode uses an SVG game board with twelve circular openings, retains the Connect Four accessible name/tooltip, and preserves pressed/expanded state. The right-aligned tooltip avoids spilling off the narrow toolbar. **836 isolated browser assertions** and actual downloaded JSON verification passed, including icon/word switching, preserved visibility and native Space/Enter activation. Changes remain local and uncommitted.

### Step 38 — Inline two-click delete confirmation

**Status:** Complete locally (2026-12-01). **Priority:** P1.

Replace the JavaScript confirmation popup for deleting an individual note with an inline confirmation in that note's existing Delete button. The first activation changes its label to exactly **Certain?**; a second distinct activation deletes that same note. Retain the existing font, button position and practical hit area; avoid layout shifts. Delete follows Use icons / Use words, including the trash icon. Certain? always remains text with the existing font—no icon alternative for confirmation. Clear All and backup-replacement confirmation are outside this change.

Arm at most one note at a time. Escape, focus leaving the action, an outside click, switching notes, or a collection/view rebuild disarms it and restores Delete. Hover alone never confirms. Mouse, touch, Enter and Space must each support two deliberate activations; key repeat must not trigger accidental deletion. Announce the armed state accessibly. If saving the deletion fails, keep the note, report the failure and require confirmation again for retry. Coordinate deletion of an edited note with existing draft/session handling.

Acceptance: no native confirm popup for individual deletion; exact Certain? text and unchanged font in word/icon modes; keyboard/touch activation; cancellation/disarming; only the armed record removed after reorder/filter changes; persistence failure/retry; and unchanged Clear All/import behavior. Update regression checks and README.

Implementation: the existing Delete button changes to Certain? without a native popup or font/geometry change. Delete retains its trash icon alternate; only Certain? is always text. Disarming restores the icon when icon mode is active. Only one record can be armed; blur, outside pointer/click, Escape and view rebuilds disarm it. Repeated keyboard keydown is prevented from confirming. Successful deletion persists the next note collection before mutating displayed data; failed writes retain the note and reset confirmation. Existing edited-note Cancel behavior, Clear All and import confirmations remain intact.

Validation: **853 isolated browser assertions** and actual downloaded JSON verification passed. New checks cover first/second activation, no native popup, unchanged font/button bounds, Escape/blur/outside touch, view rebuilds, one armed record, native Enter/Space and key-repeat prevention, icon-mode text, persistence failure/retry, reload and 320px layout. Existing deletion, note-edit, QR, filtering, clipboard and backup tests now activate both confirmation steps. README updated. Changes remain local and uncommitted.

### Step 39 — Improve Connect Four controls on mobile and touch

**Status:** Complete locally (2026-12-01). **Priority:** P1. **Dependency:** Step 38.

Improve the existing game card's touch controls while preserving desktop and keyboard play. Make the whole column a clear tap target, provide visible pressed/selected-column feedback, and make New game, difficulty and collapse controls comfortable at narrow widths. Do not rely on hover. Register one move per intentional tap; dragging to scroll, pointer cancellation, a held finger and repeated input during the CPU turn must not place extra pieces. Keep page scrolling and zoom usable outside intentional game gestures.

At a 320px viewport, seven conventional 44px-wide targets plus card gutters may not fit. Evaluate a compact column-selection row or a select-column/Drop interaction if the direct column targets prove unreliable; review the resulting touch interaction before committing to extra controls. Keep selection and drop status understandable without color alone. Preserve saved moves/scores, CPU cancellation/resume, combined filters and game visibility. No new game rules or AI work.

Acceptance: review on mobile-sized layouts and, when available, a physical touch device; exercise taps near column boundaries, scrolling across the board, touch cancellation, repeated taps, CPU turns and full columns. Check keyboard navigation/focus, desktop clicking, no horizontal overflow, game persistence and note-draft isolation. Record simulated versus physical-device validation accurately.

Implementation: whole-column touch/pen targets show a numbered highlight and release-to-drop status. A short release in the same column places one piece; movement over 10px, holds over 600ms, cancellation, hiding and focus loss cancel the aim. A 400ms repeat guard and compatibility-click suppression prevent extra moves. Mobile New game, collapse, difficulty and score controls have at least 44px height. Scrolling and zoom remain available; mouse and keyboard play are preserved. Direct column controls remain without an additional Drop selector.

Validation: **868 isolated browser assertions** and actual downloaded JSON verification passed. Browser-injected touch and keyboard input plus controlled pointer events cover taps, scrolling, holds, cancellation, boundary releases, repeated input, CPU turns, full columns, hiding, desktop clicks and 320px fit. Inspected the [mobile and desktop review](tests/artifacts/step39-game-touch-review.png), reproduced with `tests/run-browser-tests.ps1 -CaptureGameTouchReview`. Physical-device touch feel remains a manual check. Changes remain local and uncommitted.

### Step 40 — Keep awake as an optional block

**Status:** Complete locally (2026-12-01). **Priority:** P1. **Dependency:** Step 39. Supersedes Step 28's standalone-toggle presentation.

Implement Keep awake as a utility block in the normal grid with a toolbar visibility control that coexists with tags, Priority and Connect Four. Keep it separate from note counts, filters, copying, reordering, deletion and backups. Default inactive; request wake behavior only from an explicit user activation. Show a clear Start/Stop control and actual status inside the block. Remembering visibility, if supported, must not silently start wake behavior on reload.

**When the block is hidden, it does not function.** Hiding it must release any acquired screen wake lock, pause/reset fallback video, cancel pending acquisition/retry work and prevent late promise resolutions from reactivating it. Page hiding or exit also stops activity. Showing the block again makes the control available; require explicit Start to resume. Scrolling a visible block outside the viewport alone does not count as hiding it. A note-grid rebuild must preserve the block and must not duplicate locks or media.

Retain Step 28's requested muted, looping, inline local video as a best-effort fallback, using only a bundled original or freely licensed asset. Prefer the native Screen Wake Lock API when supported; distinguish acquired lock, fallback playback, inactive, unsupported and failed states. Never claim that video playback guarantees wakefulness. Handle rejected playback, unavailable APIs and browser/context restrictions without disrupting notes. No network media or external service.

Acceptance: verify explicit start/stop, hide while active, hide during a pending request, tab backgrounding, released/rejected locks, fallback playback failure, repeated visibility changes and reload. Prove that no lock/video/retry remains active while hidden. Verify coexistence with other controls, note-data isolation, narrow layout and accessible status. Include physical-device validation where available and document browser limitations.

Implementation: the toolbar toggle reveals a separate utility block after Connect Four, preserved across note rebuilds. Visibility and activity default off on reload. Start requests a native screen wake lock, with an original bundled silent WebM fallback when unavailable/rejected. Stop, hide, page backgrounding and exit release the lock and pause/reset video. Generation checks release late acquisitions and prevent stale responses from reactivating hidden blocks; returning requires explicit Start. Browser release, failed playback and unsupported mechanisms have distinct status messages. No automatic retry or note-storage changes.

Validation: **890 isolated browser assertions** and actual downloaded JSON verification passed. Added controlled wake-lock acquisition/rejection/release, overlapping requests, hide during pending lock/video, simulated backgrounding/page exit, real bundled-video playback, failed playback, unsupported state, reload, utility coexistence, note isolation and 320px checks. Existing note-only drag/order assertions exclude both utilities; wide tag-ranking coverage uses 1400px to accommodate the added toggle. Inspected [desktop](tests/artifacts/step40-wake-1200.png) and [mobile](tests/artifacts/step40-wake-320.png) layouts. OS sleep prevention and physical-device behavior remain manual checks; video fallback is explicitly best effort. Changes remain local and uncommitted.

### Step 41 — Compact pinned-note section and cross-section dragging

**Status:** Complete locally (2026-12-02). **Priority:** P1. **Dependency:** Step 40.

Add a dense **Pinned notes** section between the CopyBlocks header and the blocks section, above its toolbar. Use the open page background without a surrounding panel or visible section heading. **Do not show the section, heading or reserved space when it contains no pinned notes.** During a note drag only, an empty section may reveal a minimal dotted drop line to show pinning is available; remove it immediately when the drag ends or is cancelled. Do not expand a large empty panel. Use equal-width/equal-height square tiles with small, consistent gaps; adapt column count to available width. Each tile displays only the note's title/name, with controlled wrapping or ellipsis that does not change tile geometry. Do not show its body, tags, fill controls, QR controls or usual action rows. Keep a full accessible title and preserve the underlying note's text, appearance, tags and code settings.

Clicking a tile copies exactly the note body used by the normal Copy action. On pointer entry, immediately show a custom tooltip containing that exact text, preserving whitespace/newlines and treating it as plain text. It follows the cursor with an offset, stays within the viewport and never intercepts tile clicks or drag gestures. Hide it on exit, drag start or Escape. Long content must remain available without silently changing/truncating the copied payload; cap the preview to the viewport and provide an accessible full-text preview for keyboard/touch users. Keyboard focus shows an anchored equivalent; Enter/Space copies. Do not require hover to copy or access note actions on touch. Resolve touch preview versus drag gestures during the interaction review so a preview gesture does not also copy or pin a note.

Support dragging a normal note into the top section to pin it, and a pinned tile into the bottom section to unpin it. Move the same note rather than creating a duplicate. Allow ordering within each section, show clear drop targets (including an empty pinned section during drag), suppress copying after a drag, and preserve scroll/focus. Provide keyboard and touch-accessible Pin/Unpin/Move alternatives without permanently expanding every title-only tile. An explicit pin/unpin action is also needed to seed the first pinned tile.

Ordering/filter contract: apply the same selected-tag AND filter to both sections; note counts count each note once. Priority sorts matching notes within their section without changing manual order. Pinning is independent of tags/Priority, while manual reordering and cross-section dragging use custom unfiltered view to avoid ambiguous hidden positions; explicit Pin/Unpin remains available in filtered/Priority views. Game and Keep awake stay utility blocks in the lower grid and cannot be pinned. Do not leave a second full-size copy of a pinned note in the lower section.

Persist pinned membership and per-section order in validated optional note metadata; legacy notes default unpinned. Include it in reload/import/export, preserve existing note order on migration, and handle failed pin/move saves without losing either representation. Clear All covers both note sections but not utility blocks. Opening a pinned note's editor must keep its draft/session and Cancel/Escape semantics intact; the compact tile remains the default presentation when editing ends.

Acceptance: exact clipboard payloads; immediate pointer-following previews and viewport edges; long/Unicode/plain-text content; square geometry and density at 320px/768px/desktop; keyboard/touch alternatives; dragging both directions and within sections; no copy after drag; empty-section targets; persistence failure/retry; duplicate prevention; import/export/reload; counts/combined filters/Priority; and unaffected game/Keep awake state. Review desktop and touch interaction before finalizing the feature.

Implementation: optional validated `pinned: true` metadata moves the same saved note into a compact square grid; the collection array retains order within each section. Empty sections reserve no space, with an overlay dotted target during a drag that does not shift the page. Tiles copy the exact body and show immediate plain-text pointer-following/focus previews. A small actions menu provides a scrollable full-text Preview, Edit and Unpin; mobile exposes the action and drag controls. Editing temporarily renders one full card in the normal grid and returns to the tile on completion/cancellation. Normal cards have Pin note with an icon alternate.

Dragging supports both directions and ordering within sections, with persisted membership/order only on successful drops. Keyboard Space/Enter picks up/drops, arrows reorder, Alt+Up/Alt+Down switches sections, and Escape cancels. Explicit Pin/Unpin remains available with filters/Priority. Both sections share filters/counts, with independent Priority sorting; utility blocks stay in the lower grid, Connect Four first. Preview content uses text nodes, and pins survive reload and backup import/export.

Validation: **918 isolated browser assertions** and actual downloaded JSON verification passed. Added exact/plain-text copying and previews, keyboard focus/Escape, full-text dialog, edit cancellation, square geometry at 320/768/1200px, filters/Priority/counts, minimal empty drop target, keyboard crossing/reordering/cancellation, storage failure, reload/backup round trip, malformed metadata and legacy imports. Native browser-protocol mouse dragging pins into an empty section; touch dragging unpins without copying. Existing scrolling, note editing, game and Keep awake checks remain passing. Inspected the [desktop/mobile preview](tests/artifacts/step41-pinned-review.png), reproduced with `tests/run-browser-tests.ps1 -CapturePinnedReview`. Physical touch feel and screen-reader announcements remain manual checks. Changes remain local and uncommitted.

### Step 42 — Connect Four once-per-game learning Undo

**Status:** Complete locally (2026-12-02). **Priority:** P1. Builds on Step 39's game controls.

Add an **Undo** button inside Connect Four for learning through a second attempt. Allow exactly one successful Undo per game, including after a CPU win/game loss. Return to just before the player's most recent move: remove that move and the CPU response if one has occurred, then let the player choose again. If the CPU is still thinking, cancel its pending work and remove only the player's move; stale CPU results must not place a piece. Support the same return to a playable position after a player win or draw.

Disable Undo before the first player move and after its one use; show whether it is available or used. New game restores the allowance. Persist the used state with the round so reload, collapse/show and difficulty changes cannot replenish it. Preserve the current round's difficulty, keyboard/touch usability and saved move history. Legacy rounds without the flag start with Undo available when a player move exists.

Undoing a completed round must reverse only that round's recorded score contribution, clear its outcome/winning highlight, and allow the replayed result to be counted exactly once. Account for score resets without subtracting unrelated results or producing negative totals. Save the revised round, score bookkeeping and consumed allowance consistently; a failed save must leave the original state and allowance intact and report the failure. Note data, filters, Keep awake and backups remain unaffected.

Acceptance: ordinary player/CPU move pairs, pending CPU cancellation, undo after loss/win/draw, first-move and full-board cases, repeat-click prevention, one-use persistence across reload/hide/show, New game reset, score correction and score-reset interaction, storage failure/retry, stale worker results, keyboard/touch controls and narrow layouts. This step adds a learning retry, not unlimited game history or note-edit Undo.

Implementation: the game has an Undo button with an explicit used state. Undo removes the last human move and any CPU response, cancels stale CPU work, restores the human turn and persists `undoUsed` with the round. New game restores availability; visibility and difficulty changes do not. A per-round score marker identifies the result to reverse and is cleared by score reset. Undo saves the revised round, scores and allowance together before changing the live game; failed saves are retryable. Legacy rounds default to unused Undo and infer their recorded result only when the matching score is positive.

Validation: **938 isolated browser assertions** and actual downloaded JSON verification passed. New checks cover pending CPU cancellation/stale results, first move, complete pairs, once-only use, visibility/difficulty/reload, New game, failed saves/retry, loss/win/full-board draw, score reversal, score reset, replay scoring, legacy rounds, native keyboard/touch input, narrow layout and unchanged notes. Inspected [desktop Undo after a loss](tests/artifacts/step42-undo-1200.png) and [mobile after Undo](tests/artifacts/step42-undo-320.png). Physical-device touch testing remains manual. Changes remain local and uncommitted.

### Step 43 — Small up/down controls beside each color

**Status:** Complete locally (2026-12-03). **Priority:** P1. Supersedes Step 34's single Reverse colors button.

Replace the palette's Reverse colors button with very small up/down buttons beside each color. Up swaps that color with the preceding stop; Down swaps it with the following stop. The top color has only Down, the bottom only Up, and middle colors have both. A single color needs neither. Move the color and its opacity together, retaining the gradient's orientation and fill style. Keep the controls compact with accessible names, keyboard access and usable touch targets, without adding tall label rows. Preserve immediate saves, new-note drafts and whole-session Cancel/Escape behavior.

Acceptance: two-, three- and four-color palettes; correct end/middle controls; color/opacity pairing; focus after moving; storage failures; reload/export; Cancel/Escape restoration; and narrow layouts. Remove the obsolete Reverse colors control and update its tests and documentation during implementation.

Implementation: each multi-color row now has small adjacent move controls. Top has Down only, bottom Up only, and middle rows both; Solid has none. A move swaps neighboring color/opacity pairs, updates the primary color when needed, and keeps focus with the moved color. Existing immediate saves, retryable failed-save drafts, creation drafts and whole-session Cancel/Escape behavior remain intact. The full-width Reverse colors button is removed.

Validation: **939 isolated browser assertions** and actual downloaded JSON verification passed. Updated palette tests cover two through four stops, end/middle controls, repeated adjacent moves, native Enter/Space and focus, all orientations, opacity pairing, invalid HEX, failed saves/recovery, reload/import, new-note drafts, narrow layouts and session cancellation. Inspected the [desktop/mobile four-color editor](tests/artifacts/step43-color-move-review.png), reproduced with `tests/run-browser-tests.ps1 -CaptureColorMoveReview`. Physical touchscreen usability remains a manual check. Changes remain local and uncommitted.

### Step 44 — Middle-click notes to open their first link

**Status:** Complete locally (2026-12-03). **Priority:** P1. Follows Step 43.

Middle-clicking a normal note block or pinned tile opens its first detected link in a new tab. Reuse the existing link detector and its first-appearance order so the destination matches the note's detected links. When no link is detected, leave normal middle-click behavior unchanged; do not force a new copy action or suppress the browser's default behavior. Left-click copy and existing keyboard/touch interactions remain unchanged.

Handle one middle-button activation per gesture without also copying the note. Preserve native middle-click behavior on actual links (open that link, not the note's first link), and exclude buttons, menus, editor fields, code overlays and drag handles from the block-level shortcut. Do not trigger navigation after a drag or on utility blocks. Use the same supported URL schemes as the existing detector and open without granting the new page access to the opener.

Acceptance: normal and pinned notes; zero, one and multiple detected links; first-appearance order; exact destination and one new tab per activation; no accidental copying; unchanged no-link behavior; native links and nested controls; edit/drag isolation; and unchanged left-click, keyboard and touch behavior.

Implementation: a middle-button press/release on the same normal card or pinned tile opens the existing detector's first normalized HTTP(S) URL with `_blank` and `noopener,noreferrer`. Movement over 8px, pointer cancellation, Escape, focus loss, editing and active reordering cancel or exclude the gesture. Actual links, nested controls and code overlays retain their own behavior. Only linked note surfaces suppress middle-button autoscroll; no-link notes remain untouched. The shortcut does not invoke copy.

Validation: **964 isolated browser assertions** and actual downloaded JSON verification passed. Added first-link selection/normalization, pinned and normal activation, no-link default behavior, nested controls/actual links, code overlays, editors, movement/cancellation/cross-card release, drag isolation and unchanged primary-click copying. Browser-protocol middle-clicks trigger exactly one navigation request for each note type; `window.open` is intercepted to check destination, target and opener isolation without navigating externally. Browser tab-opening policy remains a manual integration check. Changes remain local and uncommitted.

### Step 45 — Drag notes from anywhere on their surface

**Status:** Complete locally (2026-12-03). **Priority:** P1. Extends Steps 16 and 41 beyond handle-only pointer dragging.

Allow dragging a normal block or pinned tile from anywhere on its non-interactive surface, including its title, body and empty space. Support reordering within either section and moving between pinned and normal sections. Users should not need to target the drag handle. Keep a keyboard-accessible reorder control or equivalent so keyboard users retain section switching, placement and cancellation.

Distinguish a click from a drag with a movement threshold: a normal click still copies the exact body, while a completed or cancelled drag must not copy or open a link. Preserve Step 44's middle-click behavior; only the primary pointer gesture starts dragging. Buttons, actual links, tag chips, menus, editor fields, code overlays and other interactive controls retain their own actions. Do not start surface dragging while editing or while the existing filter/Priority restrictions apply. Utility blocks remain excluded.

Preserve text selection and normal touch scrolling. Review gesture arbitration before finalizing: use a deliberate touch pickup gesture if immediate dragging would hijack scrolling, without requiring the handle. Keep the instant pinned-note preview on hover and hide it when dragging starts. Retain dotted destination previews, the minimal empty pinned target, edge scrolling, Escape/pointer cancellation, scroll/focus restoration and save-before-commit behavior.

Acceptance: pointer pickup from title/body/empty space on normal and pinned notes; short clicks versus deliberate drags; cross-section and within-section moves; no copy/navigation after completion or cancellation; nested controls and middle-click isolation; text selection; touch scrolling/pickup/cancellation; keyboard alternatives; filtered/editing restrictions; storage failure/retry; and unchanged utility state. Record browser-driven versus physical-touch validation separately.

Implementation: normal note titles, body text and blank surfaces, plus pinned tiles, can initiate primary-pointer reordering. Mouse/pen movement over 8px picks up the note; short clicks still copy. Shift-drag retains native text selection without copying. Touch holds for 400ms pick up, while movement before the hold remains normal scrolling. Interactive controls, editing, active filters and Priority are excluded. Surface drags reuse existing section placement, edge scrolling, persistence and cancellation; follow-up clicks after drop/cancellation are suppressed without swallowing the next deliberate pointer interaction. Reorder handles retain pointer and keyboard alternatives.

Validation: **987 isolated browser assertions** and actual downloaded JSON verification passed. Native browser input covers title/body/blank-space pickup, short-click copying, completed and cancelled drops, Shift text selection, filtered/Priority/editor restrictions, actual touch scrolling, held touch pickup/movement/cancellation/drop, both directions between sections, preview dismissal and failed-save restoration. Existing middle-click, utility, keyboard reorder, scroll restoration and backup tests remain passing. The expanded suite now has a 120-second execution timeout; individual debugging requests remain bounded. Physical-device touch feel and platform long-press behavior remain manual checks. Changes remain local and uncommitted.

## Feature review decisions — 2026-12-03

Accepted: remove visible note drag handles, manage tags through an in-page pop-over, merge imported backups, and add a Connect Four Threats toggle. Step 46 is complete locally. Remaining execution order: **47 → 48 → 49**; these remain planned.

Deletion Undo and quick search are not priorities; current filters are sufficient for now. Pinned-note sizing controls are declined: pinned tiles should always remain compact. Additional keyboard navigation/shortcut features are not wanted. Template placeholders remain an idea for discussion, not an approved implementation step. The previously suggested pinned-note right-click menu is also unselected.

### Step 46 — Remove visible note drag handles

**Status:** Complete locally (2026-12-03). **Priority:** P1. Follows Step 45.

Remove the visible Reorder handle/bar from normal notes and the small drag handle from pinned tiles, since surface dragging already supports pickup. Preserve mouse movement thresholds, touch hold versus scrolling, Shift text selection, click-to-copy, middle-click links, cross-section moves, previews, cancellation and persistence behavior. Update instructions so users are not directed to a removed handle.

Refactor pointer capture and drag state so they no longer depend on a visible handle. Preserve existing keyboard accessibility through an unobtrusive focusable equivalent or existing actions menu; this is compatibility for existing reordering, not the declined new keyboard-navigation feature. Keep Pin/Unpin available for explicit section changes. Do not add another permanently visible replacement handle.

Acceptance: no drag handles in either section; surface drag in both directions and within sections; touch scrolling/hold; no accidental copy or link activation; focus/cancellation; existing keyboard reorder accessibility; filter/edit restrictions; storage failure; and reduced vertical space on normal notes.

Implementation: visible normal-note bars and pinned-tile drag handles are removed. A compact Reorder control is clipped out of the normal layout and appears only when focused for keyboard access. Pointer capture and movement/cancellation listeners now belong to the card; surface drags work without a reorder control in the DOM. Pointer drops return focus to the card, while keyboard moves return to the focused control. Surface dragging, compact pinned tiles and existing Pin/Unpin actions remain intact.

Validation: **990 browser assertions** and the actual downloaded JSON comparison passed in an isolated headless Chrome profile. The PowerShell runner stalled, so the same browser suite and native-input requests were driven through a direct local debugging connection. Added hidden-control, keyboard-focus visibility and surface-drag-without-control checks; existing mouse/touch, cross-section, cancellation, storage, game and backup checks passed. Inspected the [desktop/mobile layout without handles](tests/artifacts/step46-no-handles.png). Physical touchscreen testing remains manual. Changes remain local and uncommitted.

### Step 47 — Tag management pop-over

**Status:** Planned (2026-12-03). **Priority:** P1. Execution order: after Step 46.

Add a compact Manage tags action that opens an in-page pop-over, using the site's own controls rather than JavaScript prompt/confirm dialogs. List existing tags with note counts and allow renaming, merging into another tag, and removing a tag from all notes. Removal affects tag metadata only, never note text or the notes themselves. Reuse existing normalization and case-insensitive deduplication; a rename to an existing tag offers a clear merge preview.

Preview affected-note counts and confirm destructive/bulk operations inside the pop-over. Persist the complete change before updating the collection; failed saves retain data and the proposed action for retry. Update both pinned and normal notes, selected filter chips and global counts consistently. Warn within the pop-over when a priority-tag change will affect Priority ordering. Resolve active note edits through existing draft protection rather than overwriting unsaved tags. Support Escape, outside dismissal, focus return and narrow layouts.

Acceptance: rename/merge/remove, casing and duplicate handling, empty/invalid names, selected filters, pinned notes, priority tags, active drafts, failed-save retry, reload/export and keyboard/touch pop-over use. No native JavaScript dialogs for tag-management interactions.

### Step 48 — Merge notes from backups

**Status:** Planned (2026-12-03). **Priority:** P1. Execution order: after Step 47.

Extend the existing backup preview with an explicit Merge option alongside Replace. Merge retains the current collection and appends imported notes in their saved order within their respective normal/pinned sections. Validate the entire backup first, including optional appearance, pin and code settings; malformed input must not partially change the collection.

Show counts of incoming notes and exact duplicates before committing. Default to skipping exact duplicates after normalization, comparing all persisted note fields; notes with the same title but different text, tags, appearance or pin settings remain distinct. Offer an explicit option to include exact duplicates when desired. Do not overwrite existing notes by title or infer record identity from similar content. Preview the final added/skipped counts and preserve current notes' ordering. Keep utility/game state and interface preferences outside the import. Use existing draft protection and save the merged collection atomically; failure leaves the original collection and preview available for retry.

Acceptance: legacy/current backups, duplicate detection within the incoming file and against existing notes, same-title differences, both sections and their order, full metadata, active filters/drafts, rejected data, failed saves/retry, repeated imports, reload and export.

### Step 49 — Connect Four Threats toggle

**Status:** Planned (2026-12-03). **Priority:** P1. Execution order: after Step 48.

Add a **Threats** button inside Connect Four that toggles highlights for the opponent's immediate winning moves. In the current human-versus-CPU game, show every legal column where the CPU could win with one additional piece. Evaluate gravity and full-column restrictions using the game engine; do not treat a multi-turn opportunity as an immediate threat. Highlight the landing cell or column with a distinct marker and accessible description, not color alone. If multiple winning moves exist, show all of them; if none exist, show no threat highlight.

Default off. Recompute after each move and Undo; clear highlights when toggled off or the round ends. Preserve the existing final winning-line highlight. Toggling must not place pieces, change difficulty, consume Undo or affect scores. Keep the control compact, touch-friendly and usable in icon/word presentation, with a clear pressed state. This is threat visibility only, not automatic move selection or a broader analysis panel.

Acceptance: horizontal, vertical and diagonal threats; simultaneous threats; full columns and gravity; no-threat positions; updates after CPU/human moves and Undo; finished rounds; toggle state; accessible descriptions; narrow layouts; and unchanged moves, scores and CPU behavior.

## Verification

Reorder refinement (2026-11-13): Step 16 now restores the scroll position captured at release after rebuilding/restoring the grid and returning focus. Intentional edge scrolling during a drag is retained. Regression coverage includes native scrolled drops, failed persistence and same-position release. All **454 browser assertions** and actual downloaded JSON verification passed.

Latest refinements (2026-11-12): active Priority uses animated gold lettering or a filled star, with a static gold appearance under reduced-motion preferences. Both block and editor Cancel actions preserve page scroll and return keyboard focus to the note's Edit control without scrolling (or Add when the note is filtered out). All 406 browser assertions and downloaded JSON verification pass, including top/scrolled cancellation and reduced-motion checks.

Prerequisites: Windows PowerShell 5.1+ and installed Google Chrome or Microsoft Edge. No Node, Python, packages or app build are required. From the repository root, run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\tests\run-browser-tests.ps1
```

The execution-policy option applies only to that process. The runner auto-detects standard Chrome/Edge locations; pass `-BrowserPath "C:\path\to\chrome.exe"` for another installation. A temporary profile isolates the tests from your normal browser data. The runner uses a local debugging connection for this test browser only, verifies the real JSON download, closes the browser and removes its temporary files. Browser startup/test completion and debugging requests have timeouts. Exit code 0 means success; assertions, incomplete tests, missing downloads or mismatched export contents return 1.

To verify failure reporting, append `-ForceFailure`; this deliberately fails the final assertion and must return exit code 1.

`tests/browser.html` loads the dependency-free `tests/browser.js` harness. **Use the runner rather than opening the harness in your normal profile:** the harness clears CopyBlocks storage for its origin. Open `index.html` for ordinary integrated-browser preview.

Automated coverage: controls, exact Unicode/whitespace persistence, editing, filtering, ordering, real reloads, plain-text rendering, legacy/invalid imports, deletion, clearing, actual downloaded JSON including filtered-out blocks, corrupt JSON recovery, and long-string layout at 320px/1200px. Clipboard success/rejection and fallback outcomes, storage quota failures and drag events are explicitly simulated; these check application behavior rather than OS/browser permissions or physical input.

Manual release checks: native permission prompts and OS clipboard contents, pointer-driven drag-and-drop, actual browser storage restrictions/quota exhaustion, and visual usability on mobile devices. Automated layout assertions check overflow, not full visual appearance.
