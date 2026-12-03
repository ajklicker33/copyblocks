'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const $ = selector => document.querySelector(selector);
    const list = $('#text-blocks');
    const gameCard = $('#connect-four');
    const pinnedList = $('#pinned-notes'), pinnedSection = $('#pinned-section'), pinnedTooltip = $('#pinned-tooltip');
    const title = $('#block-title');
    const text = $('#new-text');
    const tagInput = $('#block-tags');
    const add = $('#add-button');
    const filter = $('#tag-filter');
    let activeFilter = '';
    const activeFilters = new Set();
    function toggleTag(value) {
        if (activeFilters.has(value)) activeFilters.delete(value); else activeFilters.add(value);
        activeFilter = [...activeFilters].join(',');
    }

    let priorityView = false;

    const compactFilters = window.matchMedia('(max-width: 640px)');
    let blocks = [];
    let editing = null;
    let editSnapshot = null;
    let transitionKind = 'leave';
    const editKeys = ['title', 'text', 'tags', 'color', 'fill', 'colorOpacity', 'textColor'];
    const editValues = block => Object.fromEntries(editKeys.filter(key => block[key] !== undefined).map(key => [key, structuredClone(block[key])]));
    const sessionChanged = () => editing && editSnapshot && JSON.stringify(editValues(editing)) !== JSON.stringify(editSnapshot);
    let creating = false;
    let component = 'text';
    const editorPanel = $('#note-editor');
    const editorHome = $('.editor-workspace');
    const components = { text: 'Text', color: 'Color' };
    const componentFields = { title: title.closest('.input-group'), text: text.closest('.input-group'), tags: tagInput.closest('.input-group'), color: $('#note-color-picker').closest('fieldset') };
    let draftBaseline = '';
    let pendingTransition = null;
    let transitionFocus = null;
    let selectedColor = '#F8F8F8';
    let creatorColor = selectedColor;
    let fillDraft = { style: 'solid', colors: [selectedColor, '#FFFFFF'] };
    let creatorFill = structuredClone(fillDraft);
    let noteColorControl;
    let textColorControl;
    let storageBlocked = false;
    let dragging = null;
    let surfacePickup = null, surfaceTimer, suppressSurfaceClickUntil = 0;
    let iconMode = false;
    let armedDelete = null;
    const openQR = new WeakSet();
    const qrViews = new WeakMap();
    const chipTargets = new WeakMap();
    const notify = message => { $('#status').textContent = message; };
    function opaqueHex(value, fallback) {
        if (!value || !CSS.supports('color', value) || /currentcolor|var\(|inherit|initial|unset|revert|light-dark/i.test(value)) return fallback;
        const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1;
        const context = canvas.getContext('2d');
        context.fillStyle = value; context.fillRect(0, 0, 1, 1);
        const rgba = context.getImageData(0, 0, 1, 1).data;
        if (rgba[3] !== 255) return fallback;
        return '#' + [...rgba].slice(0, 3).map(channel => channel.toString(16).padStart(2, '0')).join('').toUpperCase();
    }
    function foregroundFor(hex) {
        const rgb = hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255)
            .map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
        return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722 > .179 ? '#000000' : '#FFFFFF';
    }
    function blockForeground(block) {
        if (block.textColor) return block.textColor;
        const rgb = hex => hex.slice(1).match(/../g).map(channel => parseInt(channel, 16));
        const surface = rgb(opaqueHex(getComputedStyle(document.documentElement).getPropertyValue('--surface-color').trim(), '#FFFFFF'));
        const colors = block.fill?.colors || [block.color];
        const samples = colors.map((color, i) => {
            const alpha = block.fill ? block.fill.opacities?.[i] ?? 1 : block.colorOpacity ?? 1;
            return rgb(color).map((channel, j) => channel * alpha + surface[j] * (1 - alpha));
        });
        // Equal-width gradient segments: end stops carry half the weight of interior stops.
        const weights = colors.map((_, i) => colors.length === 1 ? 1 : i === 0 || i === colors.length - 1 ? .5 : 1);
        const total = weights.reduce((a, b) => a + b, 0);
        const average = surface.map((_, j) => Math.round(samples.reduce((sum, value, i) => sum + value[j] * weights[i], 0) / total));
        return foregroundFor('#' + average.map(channel => channel.toString(16).padStart(2, '0')).join(''));
    }
    function colorControl(prefix, initial, onChange) {
        const picker = $(`#${prefix}-picker`), hex = $(`#${prefix}-hex`), error = $(`#${prefix}-error`);
        function set(value) {
            picker.value = value; hex.value = value.toUpperCase();
            hex.setCustomValidity(''); hex.setAttribute('aria-invalid', 'false'); error.textContent = '';
        }
        picker.addEventListener('input', () => { set(picker.value); onChange(picker.value.toUpperCase()); });
        hex.addEventListener('input', () => {
            const match = hex.value.trim().match(/^#?([\da-f]{6})$/i);
            if (!match) {
                const message = 'Enter six HEX digits, for example #669966.';
                hex.setCustomValidity(message); hex.setAttribute('aria-invalid', 'true'); error.textContent = message;
                return;
            }
            const value = '#' + match[1].toUpperCase(); set(value); onChange(value);
        });
        set(initial);
        return { set, valid: () => hex.reportValidity() };
    }
    function read(key) {
        try { return localStorage.getItem(key); }
        catch { notify('Browser storage is unavailable. Export your blocks before closing.'); return null; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, value); return true; }
        catch { notify('Could not save in this browser. Export your blocks before closing.'); return false; }
    }
    function normalizeTags(values) {
        const unique = new Map();
        for (const value of values.flatMap(value => value.split(','))) {
            const label = value.trim().replace(/^(?:#\s*)+/, '').trim();
            const key = label.toLowerCase();
            if (label && !unique.has(key)) unique.set(key, label);
        }
        return [...unique.values()];
    }
    function validate(data) {
        if (!Array.isArray(data) || data.some(b => !b || typeof b.text !== 'string' ||
            (b.title !== undefined && typeof b.title !== 'string') ||
            (b.color !== undefined && typeof b.color !== 'string') ||
            (b.tags !== undefined && (!Array.isArray(b.tags) || b.tags.some(tag => typeof tag !== 'string'))))) throw new Error('Invalid backup');
        return data.map(b => {
            const block = { title: b.title || 'Untitled', text: b.text, tags: normalizeTags(b.tags || []), color: opaqueHex(b.color, '#F8F8F8') };
            if (b.pinned !== undefined && typeof b.pinned !== 'boolean') throw new Error('Invalid pinned note setting');
            if (b.pinned) block.pinned = true;
            if (b.textColor !== undefined) {
                if (typeof b.textColor !== 'string' || !/^#[\da-f]{6}$/i.test(b.textColor)) throw new Error('Invalid text color');
                block.textColor = b.textColor.toUpperCase();
            }
            if (b.colorOpacity !== undefined) {
                if (!BlockFills.validOpacity(b.colorOpacity)) throw new Error('Invalid color opacity');
                if (b.colorOpacity !== 1) block.colorOpacity = b.colorOpacity;
            }
            if (b.fill !== undefined) { block.fill = BlockFills.validate(b.fill); block.color = block.fill.colors[0]; }
            if (block.fill) {
                if (b.colorOpacity !== undefined && b.colorOpacity !== (block.fill.opacities?.[0] ?? 1)) throw new Error('Mismatched color opacity');
                if (block.fill.opacities && block.fill.opacities[0] !== 1) block.colorOpacity = block.fill.opacities[0]; else delete block.colorOpacity;
            }
            if (b.codePin !== undefined) {
                const pin = b.codePin;
                if (!pin || typeof pin !== 'object' || Array.isArray(pin) || !['qr', 'barcode'].includes(pin.format) ||
                    !(pin.payload === null || typeof pin.payload === 'string' && /^https?:\/\//i.test(pin.payload))) throw new Error('Invalid pinned code settings');
                if (pin.payload !== null) { const url = new URL(pin.payload); if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Invalid pin URL'); }
                block.codePin = resolvedPin(block, pin);
            }
            return block;
        });
    }
    function resolvedPin(block, pin) {
        const urls = linksIn(block.text);
        return { format: pin.format, payload: pin.payload === null || urls.includes(pin.payload) ? pin.payload : urls[0] || null };
    }
    function persistPin(block, pin) {
        if (storageBlocked) { notify('Saved data could not be read. Recover it before saving pins.'); return false; }
        const updated = { ...block }; if (pin) updated.codePin = pin; else delete updated.codePin;
        if (!write('textBlocks', JSON.stringify(blocks.map(value => value === block ? updated : value)))) return false;
        if (pin) block.codePin = pin; else delete block.codePin;
        return true;
    }
    function save() {
        if (storageBlocked) { notify('Existing saved data could not be read. Export this session or import a valid backup before replacing it.'); return; }
        write('textBlocks', JSON.stringify(blocks));
    }
    const tags = block => block.tags.map(tag => tag.toLowerCase());
    function chooseColor(color) {
        selectedColor = color;
        fillDraft.colors[0] = color;
        noteColorControl?.set(color);
    }
    function resetEditor() {
        if (editing) fillDraft = structuredClone(creatorFill);
        chooseColor(editing ? creatorColor : selectedColor);
        editing = null; editSnapshot = null; title.value = ''; text.value = ''; tagInput.value = ''; add.textContent = 'Add Text Block';
        creating = false; editorPanel.hidden = true; editorHome.prepend(editorPanel);
        $('#cancel-edit').hidden = true;
        updateDetectedLinks();
    }
    function loadBlockDraft() {
        fillDraft = editing.fill ? structuredClone(editing.fill) : { style: 'solid', colors: [editing.color, '#FFFFFF'], opacities: [editing.colorOpacity ?? 1, 1] };
        if (editing.textColor) fillDraft.textColor = editing.textColor;
        title.value = editing.title; text.value = editing.text; tagInput.value = editing.tags.join(', '); chooseColor(editing.color);
        updateDetectedLinks();
    }
    function rawDraft() {
        const values = { title: title.value, text: text.value, tags: tagInput.value, color: $('#note-color-hex').value };
        const stopHex = [...editorPanel.querySelectorAll('[data-stop-hex], [data-opacity-number]')].map(field => field.value);
        if (fillDraft.textColor) stopHex.push($('#text-color-hex').value);
        return JSON.stringify(creating ? { ...values, fill: fillDraft, stopHex } : component === 'color' ? { color: values.color, fill: fillDraft, stopHex } : { title: values.title, text: values.text, tags: values.tags });
    }
    function focusComponent() {
        ({ title, text, tags: tagInput, color: $('#note-color-hex') })[component].focus({ preventScroll: true });
    }
    function configureEditor() {
        renderFillControls();
        editorPanel.hidden = false;
        $('#editor-heading').textContent = creating ? 'New block' : `Edit ${components[component].toLowerCase()}`;
        for (const [key, field] of Object.entries(componentFields)) field.hidden = !creating && (component === 'color' ? key !== 'color' : key === 'color');
        $('#detected-links').hidden = !creating && component !== 'text';
        $('#component-controls').hidden = creating;
        $('#component-controls').replaceChildren();
        for (const [key, label] of Object.entries(components)) {
            const control = button(label, () => {
                if (key === component) { focusComponent(); return; }
                transitionDraft(() => {
                    component = key; loadBlockDraft(); configureEditor(); draftBaseline = rawDraft(); focusComponent();
                }, 'component');
            });
            control.dataset.component = key; control.setAttribute('aria-pressed', String(component === key));
            $('#component-controls').append(control);
        }
        add.textContent = creating ? 'Add Text Block' : `Save ${components[component].toLowerCase()}`;
        add.hidden = !creating && component === 'color';
        $('#cancel-edit').hidden = false; $('#cancel-edit').textContent = creating ? 'Cancel new block' : 'Cancel editing';
        $('#done-edit').hidden = creating || component !== 'color';
        list.querySelector('.is-editing [data-label="Save"]')?.toggleAttribute('hidden', component === 'color');
    }
    function beginEdit(block) {
        transitionDraft(() => {
            const x = scrollX, y = scrollY;
            if (!editing) { creatorColor = selectedColor; creatorFill = structuredClone(fillDraft); }
            creating = false; editing = block; editSnapshot = editValues(block); component = 'text'; loadBlockDraft(); configureEditor();
            draftBaseline = rawDraft(); render(); focusComponent();
            window.scrollTo(x, y);
        });
    }
    function finishEditing() {
        const block = editing, x = scrollX, y = scrollY;
        resetEditor(); render();
        (document.querySelector(`[data-index="${blocks.indexOf(block)}"] .pinned-copy, [data-index="${blocks.indexOf(block)}"] [data-label="Edit"]`) || $('#new-block')).focus({ preventScroll: true });
        window.scrollTo(x, y);
    }
    function restoreSession() {
        if (!sessionChanged()) return true;
        const restored = { ...editing, ...structuredClone(editSnapshot) };
        for (const key of editKeys) if (!(key in editSnapshot)) delete restored[key];
        if (!write('textBlocks', JSON.stringify(blocks.map(block => block === editing ? restored : block)))) {
            notify('Could not restore the original block. Editing remains open; try Cancel again.'); return false;
        }
        for (const key of editKeys) if (!(key in editSnapshot)) delete editing[key];
        Object.assign(editing, editValues(restored));
        return true;
    }
    function cancelEditing() {
        if (!restoreSession()) return false;
        finishEditing(); notify('Editing cancelled.'); return true;
    }
    function transitionDraft(next, kind = 'leave') {
        if (!(editing || creating) || (rawDraft() === draftBaseline && (kind !== 'leave' || !sessionChanged()))) { next(); return; }
        pendingTransition = next; transitionKind = kind; transitionFocus = document.activeElement;
        $('#draft-description').textContent = creating ? 'Save this new block before continuing?' : kind === 'leave' ? 'Keep changes from this editing session? Discard restores the original text and colors.' : `Save changes to ${components[component].toLowerCase()} before continuing?`;
        $('#draft-dialog').showModal(); $('#draft-keep').focus();
    }
    function closeDraftDialog() { $('#draft-dialog').close(); pendingTransition = null; transitionFocus?.focus({ preventScroll: true }); }
    $('#draft-keep').addEventListener('click', closeDraftDialog);
    $('#draft-dialog').addEventListener('cancel', event => { event.preventDefault(); closeDraftDialog(); cancelEditing(); });
    $('#draft-discard').addEventListener('click', () => {
        const next = pendingTransition, kind = transitionKind; closeDraftDialog();
        if (kind !== 'component' && !restoreSession()) return;
        next?.();
    });
    $('#draft-save').addEventListener('click', () => {
        const next = pendingTransition;
        // Close the modal so validation can focus the field that needs attention.
        closeDraftDialog(); if (saveDraft(true)) next?.();
    });
    $('#new-block').addEventListener('click', () => transitionDraft(() => {
        resetEditor(); creating = true; component = 'text'; configureEditor(); draftBaseline = rawDraft(); render(); title.focus({ preventScroll: true });
    }));
    $('#done-edit').addEventListener('click', () => transitionDraft(finishEditing, 'accept'));
    editorPanel.addEventListener('click', event => event.stopPropagation());
    editorPanel.addEventListener('pointerdown', event => event.stopPropagation());
    const copyTimers = new Map();
    const copyRequests = new WeakMap();
    function clearCopyFeedback(card) {
        clearTimeout(copyTimers.get(card)); copyTimers.delete(card);
        card.querySelector('.copy-overlay')?.remove();
    }
    async function copy(value, card) {
        $('#copy-status').textContent = '';
        const request = {}; copyRequests.set(card, request); clearCopyFeedback(card);
        try {
            if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
            else {
                const field = document.createElement('textarea');
                field.value = value; field.style.position = 'fixed'; field.style.left = '-9999px';
                const focused = document.activeElement;
                document.body.append(field); field.select();
                try { if (!document.execCommand('copy')) throw new Error('Copy failed'); }
                finally { field.remove(); focused?.focus(); }
            }
            if (!card.isConnected || copyRequests.get(card) !== request) return;
            const overlay = document.createElement('span'); overlay.className = 'copy-overlay';
            overlay.textContent = 'Copied!'; overlay.setAttribute('aria-hidden', 'true');
            card.append(overlay);
            copyTimers.set(card, setTimeout(() => clearCopyFeedback(card), 1500));
            notify(''); $('#copy-status').textContent = 'Copied!';
        } catch {
            if (!card.isConnected || copyRequests.get(card) !== request) return;
            clearCopyFeedback(card);
            notify('Copy failed. Check clipboard permissions or select and copy the text manually.');
        }
    }
    function button(label, action) {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
        b.addEventListener('click', event => { event.stopPropagation(); action(); }); return b;
    }
    const actionPaths = {
        'Connect Four': 'M3 3h18v16H3z M5 19v3 M19 19v3',
        Priority: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z',
        Copy: 'M8 8h12v12H8z M16 8V4H4v12h4',
        Duplicate: 'M4 3h10v4 M3 4v13h4 M8 8h13v13H8z M11 14h7 M14.5 11v7',
        Edit: 'm4 16 12-12 4 4-12 12H4z M13 7l4 4',
        Delete: 'M3 6h18 M9 6V3h6v3 M6 6l1 15h10l1-15 M10 10v7 M14 10v7',
        Save: 'M4 3h13l4 4v14H3V3z M7 3v6h10V3 M7 21v-8h10v8',
        Cancel: 'm5 5 14 14 M19 5 5 19',
        'Pin note': 'M8 3h8 M9 3v7l-4 4h14l-4-4V3 M12 14v8',
        'Unpin note': 'M8 3h8 M9 3v7l-4 4h14l-4-4V3 M12 14v8 M3 3l18 18',
        'Show QR/Barcode': 'M3 3h6v6H3z M15 3h6v6h-6z M3 15h6v6H3z M15 13v8 M12 16h9 M18 19h3',
        'Hide QR/Barcode': 'M3 3h6v6H3z M15 3h6v6h-6z M3 15h6v6H3z M14 17h8'
    };
    function presentAction(control, label = control.dataset.label) {
        control.dataset.label = label;
        control.setAttribute('aria-label', label === 'Save' ? 'Save changes' : label);
        control.title = label === 'Save' ? 'Save changes' : label;
        control.classList.toggle('danger-action', label === 'Delete' || label === 'Cancel');
        const confirmingDelete = label === 'Delete' && armedDelete?.control === control;
        control.classList.toggle('icon-action', iconMode && !confirmingDelete);
        control.replaceChildren();
        if (confirmingDelete) {
            control.textContent = 'Certain?';
            control.setAttribute('aria-label', `Certain? Delete ${armedDelete.block.title}`);
            control.title = 'Click again to delete this note. Escape cancels.';
            return;
        }
        if (iconMode) {
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
            svg.setAttribute('focusable', 'false');
            const path = document.createElementNS(svg.namespaceURI, 'path'); path.setAttribute('d', actionPaths[label]);
            svg.append(path); control.append(svg);
            if (label === 'Connect Four') {
                for (let row = 0; row < 3; row++) for (let col = 0; col < 4; col++) {
                    const hole = document.createElementNS(svg.namespaceURI, 'circle');
                    hole.setAttribute('cx', String(6 + col * 4)); hole.setAttribute('cy', String(7 + row * 4));
                    hole.setAttribute('r', '1'); hole.setAttribute('stroke-width', '1'); svg.append(hole);
                }
            }
            if (label.endsWith('QR/Barcode')) {
                svg.setAttribute('viewBox', '0 0 54 24'); svg.classList.add('combined-code-icon');
                const bars = document.createElementNS(svg.namespaceURI, 'path');
                bars.setAttribute('d', 'M30 3 25 21 M35 4v16 M39 4v16 M42 4v16 M47 4v16 M51 4v16'); svg.append(bars);
            }
        } else control.textContent = label;
    }
    function actionButton(label, action) {
        const control = button(label, action); presentAction(control, label); return control;
    }
    function disarmDelete() {
        const control = armedDelete?.control; armedDelete = null;
        if (control) presentAction(control, 'Delete');
    }
    function confirmDelete(block, control) {
        if (armedDelete?.block !== block || armedDelete.control !== control) {
            disarmDelete(); control.focus({ preventScroll: true }); armedDelete = { block, control };
            presentAction(control, 'Delete');
            $('#copy-status').textContent = `Delete ${block.title}? Activate Certain? to confirm, or Escape to cancel.`;
            control.addEventListener('blur', disarmDelete, { once: true }); return;
        }
        const index = blocks.indexOf(block);
        disarmDelete();
        if (index < 0) return;
        if (storageBlocked) { notify('Saved data could not be read. Recover it before deleting notes.'); return; }
        const next = blocks.filter(value => value !== block);
        if (!write('textBlocks', JSON.stringify(next))) return;
        blocks = next; render(); notify('Note deleted.');
        (list.querySelector(`[data-index="${Math.min(index, blocks.length - 1)}"] [data-label="Edit"]`) || $('#new-block')).focus({ preventScroll: true });
    }
    for (const type of ['pointerdown', 'click']) document.addEventListener(type, event => {
        if (armedDelete && !armedDelete.control.contains(event.target)) disarmDelete();
    }, true);
    document.addEventListener('keydown', event => {
        if (!armedDelete) return;
        if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); disarmDelete(); $('#copy-status').textContent = 'Deletion cancelled.'; }
        else if (event.repeat && (event.key === 'Enter' || event.key === ' ') && armedDelete.control === event.target) event.preventDefault();
    }, true);
    function updateActionStyle() {
        $('#action-style-button').textContent = iconMode ? 'Use words' : 'Use icons';
        $('#action-style-button').setAttribute('aria-pressed', String(iconMode));
        list.querySelectorAll('button[data-label]').forEach(control => presentAction(control));
        updatePriorityControl();
        presentAction($('#connect-four-toggle'), 'Connect Four');
    }
    function updatePriorityControl() {
        const control = $('#priority-toggle');
        presentAction(control, 'Priority');
        control.setAttribute('aria-pressed', String(priorityView));
        control.setAttribute('aria-label', priorityView ? 'Priority view: switch to custom order' : 'Show priority view');
        control.title = priorityView ? 'Show your custom arrangement' : 'View by P0–P99 tags without changing your arrangement';
    }
    $('#priority-toggle').addEventListener('click', () => {
        endMove(false, false); priorityView = !priorityView; updatePriorityControl(); render();
    });
    function priorityOf(block) {
        const values = block.tags.filter(tag => /^p(?:0|[1-9]\d?)$/i.test(tag)).map(tag => Number(tag.slice(1)));
        return values.length ? Math.min(...values) : Infinity;
    }
    $('#action-style-button').addEventListener('click', () => {
        iconMode = !iconMode; write('actionIconMode', String(iconMode)); updateActionStyle();
    });
    function linksIn(value) {
        const links = new Set();
        // Explicit HTTP(S), at a word boundary; never interpret the body as HTML.
        const candidates = value.matchAll(/(?:^|[\s([{<"'“‘])(https?:\/\/[^\s<>"'`“”‘’]+)/giu);
        for (const match of candidates) {
            let candidate = match[1];
            // Trim sentence punctuation and unmatched closing delimiters only.
            let previous;
            do {
                previous = candidate;
                candidate = candidate.replace(/[.,!?:;]+$/u, '');
                for (const [open, close] of [['(', ')'], ['[', ']'], ['{', '}']]) {
                    while (candidate.endsWith(close) && candidate.split(close).length > candidate.split(open).length) {
                        candidate = candidate.slice(0, -1);
                    }
                }
            } while (candidate !== previous);
            try {
                const url = new URL(candidate);
                if (url.protocol === 'http:' || url.protocol === 'https:') links.add(url.href);
            } catch { /* Ignore malformed URLs; the original text is still copyable. */ }
        }
        return [...links];
    }
    let middleGesture = null;
    function middleNote(target) {
        if (!(target instanceof Element) || dragging) return null;
        const card = target.closest('.text-block, .pinned-note');
        if (!card || card.classList.contains('is-editing') || target.closest('.qr-view, .pinned-actions')) return null;
        const control = target.closest('a, button, input, textarea, select, summary, [contenteditable], [role="button"]');
        if (control && !control.classList.contains('pinned-copy')) return null;
        const block = blocks[Number(card.dataset.index)];
        const url = block && linksIn(block.text)[0];
        return url ? {card, block, url} : null;
    }
    document.addEventListener('mousedown', event => {
        middleGesture = null;
        if (event.button !== 1 || event.defaultPrevented) return;
        const note = middleNote(event.target); if (!note) return;
        middleGesture = {...note, x:event.clientX, y:event.clientY, ready:false};
        // Prevent middle-button autoscroll only for a note with a link.
        event.preventDefault();
    });
    document.addEventListener('mousemove', event => {
        if (middleGesture && Math.hypot(event.clientX-middleGesture.x, event.clientY-middleGesture.y)>8) middleGesture=null;
    });
    document.addEventListener('mouseup', event => {
        if (!middleGesture) return;
        const note=middleNote(event.target);
        if (event.button!==1 || note?.card!==middleGesture.card || Math.hypot(event.clientX-middleGesture.x,event.clientY-middleGesture.y)>8) { middleGesture=null; return; }
        middleGesture.ready=true;
    });
    document.addEventListener('auxclick', event => {
        const gesture=middleGesture; middleGesture=null;
        if (event.button!==1 || event.defaultPrevented || !gesture?.ready) return;
        const note=middleNote(event.target);
        if (note?.card!==gesture.card || note.block!==gesture.block || note.url!==gesture.url) return;
        event.preventDefault(); hidePinnedTooltip();
        window.open(note.url, '_blank', 'noopener,noreferrer');
    });
    document.addEventListener('pointercancel', () => { middleGesture=null; });
    document.addEventListener('keydown', event => { if (event.key==='Escape') middleGesture=null; });
    window.addEventListener('blur', () => { middleGesture=null; });
    function linkList(urls) {
        const items = document.createElement(urls.length > 1 ? 'ol' : 'ul'); items.className = 'link-list';
        for (const url of urls) {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
            link.textContent = url;
            link.setAttribute('aria-label', `${url} (opens in new tab)`);
            link.draggable = false;
            link.addEventListener('click', event => event.stopPropagation());
            link.addEventListener('dragstart', event => { event.preventDefault(); event.stopPropagation(); });
            item.append(link); items.append(item);
        }
        return items;
    }
    function updateDetectedLinks() {
        const urls = linksIn(text.value);
        const preview = $('#detected-links-list');
        preview.replaceChildren(...linkList(urls).children);
        preview.style.listStyleType = urls.length > 1 ? 'decimal' : 'disc';
        preview.hidden = !urls.length;
        $('#no-detected-links').hidden = !!urls.length;
    }
    function qrView(block) {
        const cached = qrViews.get(block);
        const columnWidth = parseFloat(getComputedStyle(list).gridTemplateColumns) || list.clientWidth;
        const maxBarcodeWidth = Math.max(0, columnWidth - 28);
        if (cached && cached.text === block.text && cached.title === block.title) return cached.element;
        const element = document.createElement('div'); element.className = 'qr-view';
        element.setAttribute('role', 'region'); element.setAttribute('aria-label', `QR codes for ${block.title}`);
        element.addEventListener('click', event => event.stopPropagation());
        element.addEventListener('pointerdown', event => event.stopPropagation());
        const controls = document.createElement('div'); controls.className = 'qr-controls';
        const selector = document.createElement('select'); selector.setAttribute('aria-label', `QR content for ${block.title}`);
        const format = document.createElement('select'); format.className = 'code-format'; format.setAttribute('aria-label', 'Code format');
        for (const [value, label] of [['qr', 'QR'], ['barcode', 'Code 128']]) {
            const option = document.createElement('option'); option.value = value; option.textContent = label; format.append(option);
        }
        format.value = block.codePin?.format || cached?.format || 'qr';
        const urls = linksIn(block.text);
        ['Full text QR', ...urls.map((_, i) => urls.length > 1 ? `Link ${i + 1}` : 'Link')].forEach((label, i) => {
            const option = document.createElement('option'); option.value = i; option.textContent = label; selector.append(option);
        });
        selector.value = urls.length ? '1' : '0';
        if (block.codePin) selector.value = block.codePin.payload === null ? '0' : String(urls.indexOf(block.codePin.payload) + 1);
        else if (cached?.payload === null || urls.includes(cached?.payload)) selector.value = cached.payload === null ? '0' : String(urls.indexOf(cached.payload) + 1);
        const pin = button('', () => {
            if (!persistPin(block, block.codePin ? null : { format: format.value, payload: Number(selector.value) ? urls[Number(selector.value) - 1] : null })) return;
            updatePin();
        }); pin.className = 'qr-pin';
        const pinSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        pinSvg.setAttribute('viewBox', '0 0 24 24'); pinSvg.setAttribute('aria-hidden', 'true');
        const pinPath = document.createElementNS(pinSvg.namespaceURI, 'path');
        pinPath.setAttribute('d', 'M8 3h8 M9 3v7l-3 4h12l-3-4V3 M12 14v7');
        pinSvg.append(pinPath); pin.append(pinSvg);
        function updatePin() {
            pin.setAttribute('aria-pressed', String(!!block.codePin));
            pin.setAttribute('aria-label', block.codePin ? 'Unpin QR' : 'Pin QR');
            pin.title = block.codePin ? 'Unpin QR to stop reopening after reload' : 'Pin QR open across reloads';
        }
        updatePin();
        const close = button('×', () => closeQR(block)); close.className = 'qr-close';
        close.setAttribute('aria-label', 'Close QR'); close.title = 'Close QR';
        controls.append(pin, selector, close);
        const content = document.createElement('div'); content.className = 'qr-content';
        element.append(controls, format, content);
        function showCode() {
            content.replaceChildren();
            const index = Number(selector.value);
            const width = element.isConnected ? element.clientWidth - 24 : maxBarcodeWidth;
            const currentState = qrViews.get(block); if (currentState) currentState.width = width;
            try {
                const payload = index ? urls[index - 1] : block.text;
                const canvas = format.value === 'barcode' ? window.CopyBlocksBarcode.createCanvas(payload, block.title, width) : window.CopyBlocksQR.createCanvas(payload, block.title);
                if (index) canvas.setAttribute('aria-label', `${selector.selectedOptions[0].textContent} ${format.value} for ${block.title}: ${urls[index - 1]}`);
                const copyCode = button('', () => copy(payload, element.closest('.text-block')));
                copyCode.className = 'qr-copy'; copyCode.setAttribute('aria-label', `Copy ${selector.selectedOptions[0].textContent} content`);
                copyCode.title = 'Copy the text represented by this QR code'; copyCode.append(canvas);
                content.append(copyCode);
            } catch (error) {
                const message = document.createElement('p'); message.className = 'qr-error'; message.setAttribute('role', 'status');
                message.textContent = error.message || 'Could not generate this QR code. Copying still works.'; content.append(message);
                if (format.value === 'barcode') content.append(button('Use QR', () => { format.value = 'qr'; format.dispatchEvent(new Event('change')); }));
            }
        }
        function changeCode() {
            if (block.codePin && !persistPin(block, { format: format.value, payload: Number(selector.value) ? urls[Number(selector.value) - 1] : null })) {
                selector.value = block.codePin.payload === null ? '0' : String(urls.indexOf(block.codePin.payload) + 1); format.value = block.codePin.format; return;
            }
            selector.options[0].textContent = format.value === 'qr' ? 'Full text QR' : 'Full text barcode';
            const state = qrViews.get(block); if (state) { state.format = format.value; state.payload = Number(selector.value) ? urls[Number(selector.value) - 1] : null; }
            showCode();
        }
        selector.addEventListener('change', changeCode); format.addEventListener('change', changeCode);
        selector.options[0].textContent = format.value === 'qr' ? 'Full text QR' : 'Full text barcode'; showCode();
        qrViews.set(block, { text: block.text, title: block.title, element, width: maxBarcodeWidth, format: format.value, payload: Number(selector.value) ? urls[Number(selector.value) - 1] : null, refresh: showCode });
        return element;
    }
    function closeQR(block, focus = true) {
        if (block.codePin && !persistPin(block, null)) return;
        const view = qrViews.get(block)?.element;
        const opener = view?.closest('.text-block')?.querySelector('.block-code-actions button');
        openQR.delete(block); qrViews.delete(block); view?.remove();
        if (opener) { presentAction(opener, 'Show QR/Barcode'); opener.setAttribute('aria-expanded', 'false'); if (focus) opener.focus({ preventScroll: true }); }
    }
    let qrOutside = [];
    document.addEventListener('pointerdown', event => {
        qrOutside = event.isPrimary && event.button === 0 ? blocks.filter(block => {
            const view = qrViews.get(block)?.element;
            return !block.codePin && view?.isConnected && !view.contains(event.target);
        }) : [];
        if (qrOutside.length && !event.target.closest('.qr-view')) {
            event.preventDefault(); event.stopPropagation();
        }
    }, true);
    document.addEventListener('pointercancel', () => { qrOutside = []; }, true);
    document.addEventListener('click', event => {
        const dismiss = qrOutside.filter(block => !qrViews.get(block)?.element.contains(event.target)); qrOutside = [];
        if (!dismiss.length) return;
        event.preventDefault(); event.stopPropagation(); dismiss.forEach(block => closeQR(block));
    }, true);
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || $('#backups-dialog').open) return;
        const open = blocks.filter(block => !block.codePin && qrViews.get(block)?.element.isConnected);
        if (open.length) { event.preventDefault(); open.forEach(block => closeQR(block)); }
    });
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || event.defaultPrevented || dragging || document.querySelector('dialog[open]')) return;
        const appearance = $('.appearance-settings');
        if (appearance.open && appearance.contains(event.target)) {
            event.preventDefault(); appearance.open = false; appearance.querySelector('summary').focus(); return;
        }
        if (editing || creating) { event.preventDefault(); cancelEditing(); }
    });
    function renderTagFilters() {
        const focusedKey = document.activeElement.dataset?.tagFilter;
        const counts = new Map();
        blocks.forEach(block => block.tags.forEach(label => {
            const key = label.toLowerCase();
            if (!counts.has(key)) counts.set(key, { key, label, count: 0 });
            counts.get(key).count++;
        }));
        const ordered = [...counts.values()].sort((a, b) => b.count - a.count || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
        for (const value of activeFilters) if (!counts.has(value.slice(4))) activeFilters.delete(value);
        activeFilter = [...activeFilters].join(',');
        filter.dataset.activeTag = activeFilter;
        filter.dataset.activeTags = JSON.stringify([...activeFilters]);
        function tagButton(tag) {
            const value = 'tag:' + tag.key;
            const control = button('', () => {
                control.focus({ preventScroll: true });
                toggleTag(value);
                render();
            });
            control.className = 'filter-tag'; control.dataset.tagFilter = value;
            control.title = `${tag.label} (${tag.count})`;
            control.setAttribute('aria-pressed', String(activeFilters.has(value)));
            control.setAttribute('aria-label', `${tag.label}, ${tag.count} ${tag.count === 1 ? 'note' : 'notes'}`);
            const label = document.createElement('span'); label.className = 'filter-tag-label'; label.textContent = tag.label;
            const count = document.createElement('span'); count.className = 'tag-count'; count.textContent = tag.count;
            control.append(label, count);
            return control;
        }
        const popular = $('#popular-tags');
        popular.replaceChildren(...ordered.map(tagButton));
        $('#all-tags').textContent = `All (${blocks.length})`;
        const rowWidth = filter.clientWidth;
        const allWidth = $('#all-tags').getBoundingClientRect().width;
        const candidates = [...popular.children].map((control, i) => ({ control, tag: ordered[i], width: control.getBoundingClientRect().width }));
        function fitting(extraWidth) {
            let used = 0;
            return candidates.filter(candidate => {
                if (used + candidate.width > Math.max(0, rowWidth - allWidth - extraWidth - 12)) return false;
                used += candidate.width + 6; return true;
            });
        }
        let visible = fitting(0);
        const selected = ordered.filter(tag => activeFilters.has('tag:' + tag.key));
        const extraWidth = candidates.filter(candidate => selected.includes(candidate.tag) && !visible.includes(candidate)).reduce((sum, candidate) => sum + candidate.width + 6, 0);
        if (extraWidth) visible = fitting(extraWidth);
        const top = visible.map(candidate => candidate.tag);
        candidates.forEach(candidate => { if (!visible.includes(candidate)) candidate.control.remove(); });
        $('#active-tag').replaceChildren(...selected.filter(tag => !top.includes(tag)).map(tagButton));
        $('#all-tags').setAttribute('aria-pressed', String(!activeFilter));
        $('#all-tags').textContent = `All (${blocks.length})`;
        const details = $('#more-tags');
        details.hidden = !ordered.length;
        if (details.hidden) {
            if (details.contains(document.activeElement)) $('#all-tags').focus({ preventScroll: true });
            details.open = false;
        }
        $('#more-tags-label').textContent = `Show all tags (${ordered.length})`;
        $('#more-tag-list').replaceChildren(...ordered.map(tagButton));
        if (focusedKey !== undefined) {
            const replacement = [...filter.querySelectorAll('[data-tag-filter]')].find(control =>
                control.dataset.tagFilter === focusedKey && (!control.closest('details') || details.open));
            (replacement || $('#all-tags')).focus({ preventScroll: true });
        }
    }
    function hidePinnedTooltip() {
        pinnedTooltip.hidden = true;
        pinnedList.querySelectorAll('[aria-describedby="pinned-tooltip"]').forEach(control => control.removeAttribute('aria-describedby'));
    }
    function showPinnedTooltip(block, control, point) {
        if (dragging) return;
        pinnedTooltip.textContent = block.text; pinnedTooltip.hidden = false;
        control.setAttribute('aria-describedby', 'pinned-tooltip');
        const bounds = control.getBoundingClientRect();
        const x = point?.clientX ?? bounds.left, y = point?.clientY ?? bounds.bottom;
        const rect = pinnedTooltip.getBoundingClientRect();
        pinnedTooltip.style.left = `${Math.max(8, Math.min(x + 14, innerWidth - rect.width - 8))}px`;
        pinnedTooltip.style.top = `${Math.max(8, Math.min(y + 14, innerHeight - rect.height - 8))}px`;
    }
    document.addEventListener('keydown', event => { if (event.key === 'Escape') hidePinnedTooltip(); });
    window.addEventListener('scroll', hidePinnedTooltip, true);
    window.addEventListener('blur', hidePinnedTooltip);
    function moveNote(block, pinned, position) {
        if (storageBlocked) { notify('Recover saved data before moving notes.'); return false; }
        const remaining = blocks.filter(item => item !== block);
        const peers = remaining.filter(item => !!item.pinned === pinned);
        const before = peers[position];
        const index = before ? remaining.indexOf(before) : peers.length ? remaining.indexOf(peers.at(-1)) + 1 : remaining.length;
        const value = { ...block }; if (pinned) value.pinned = true; else delete value.pinned;
        remaining.splice(index, 0, value);
        if (!write('textBlocks', JSON.stringify(remaining))) return false;
        if (pinned) block.pinned = true; else delete block.pinned;
        remaining[index] = block; blocks = remaining; return true;
    }
    function changePinned(block) {
        transitionDraft(() => {
            const pinned = !block.pinned;
            if (!moveNote(block, pinned, blocks.length)) return;
            render();
            document.querySelector(`[data-index="${blocks.indexOf(block)}"] .pinned-copy, [data-index="${blocks.indexOf(block)}"] [data-label="Edit"]`)?.focus({preventScroll:true});
            notify(pinned ? 'Note pinned.' : 'Note moved to normal blocks.');
        });
    }
    function pinnedTile(block, index) {
        const card = document.createElement('article'); card.className = 'pinned-note'; card.dataset.index = index;
        card.style.color = blockForeground(block); BlockFills.apply(card, block.fill, block.color, block.colorOpacity);
        const control = button(block.title, () => { hidePinnedTooltip(); copy(block.text, card); });
        control.className = 'pinned-copy'; control.setAttribute('aria-label', `Copy ${block.title}`);
        const label = document.createElement('span'); label.textContent = block.title; control.replaceChildren(label);
        control.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') showPinnedTooltip(block, control, event); });
        control.addEventListener('pointermove', event => { if (event.pointerType !== 'touch') showPinnedTooltip(block, control, event); });
        control.addEventListener('pointerleave', hidePinnedTooltip);
        control.addEventListener('focus', () => showPinnedTooltip(block, control)); control.addEventListener('blur', hidePinnedTooltip);
        const menu = document.createElement('details'); menu.className = 'pinned-actions';
        const summary = document.createElement('summary'); summary.textContent = '…'; summary.setAttribute('aria-label', `Actions for ${block.title}`);
        const actions = document.createElement('div');
        actions.append(button('Preview', () => {
            hidePinnedTooltip(); $('#pinned-preview-title').textContent = block.title;
            $('#pinned-preview-text').textContent = block.text; $('#pinned-preview').showModal();
        }), button('Edit', () => beginEdit(block)), button('Unpin', () => changePinned(block)));
        menu.addEventListener('toggle', () => { if (menu.open) hidePinnedTooltip(); });
        menu.append(summary, actions);
        const handle = button('Reorder', () => {}); handle.className = 'reorder-control';
        handle.setAttribute('aria-label', `Reorder ${block.title}`); handle.setAttribute('aria-describedby', 'reorder-help'); handle.setAttribute('aria-pressed', 'false');
        handle.disabled = !!editing || creating || !!activeFilter || priorityView;
        wireReorder(block, card, handle);
        card.append(control, menu, handle); pinnedList.append(card);
    }
    const sectionList = pinned => pinned ? pinnedList : list;
    const sectionCards = pinned => [...sectionList(pinned).querySelectorAll(pinned ? '.pinned-note' : '.text-block')].filter(card => card !== dragging?.card);
    const announceMove = message => { $('#reorder-status').textContent = message; };
    function endMove(commit = false, focus = true) {
        cancelSurfacePickup();
        if (!dragging) return;
        const x = window.scrollX, y = window.scrollY;
        const move = dragging; dragging = null;
        if (move.surface) suppressSurfaceClickUntil = performance.now() + 700;
        cancelAnimationFrame(move.frame);
        if (move.pointerId !== undefined && move.card.hasPointerCapture(move.pointerId)) move.card.releasePointerCapture(move.pointerId);
        move.card.classList.remove('dragging');
        for (const key of ['width', 'height', 'left', 'top']) move.card.style[key] = '';
        move.placeholder.replaceWith(move.card);
        move.handle?.setAttribute('aria-pressed', 'false');
        let saved = false;
        if (commit && (move.position !== move.from || move.pinned !== move.originalPinned) && !editing && !activeFilter && !priorityView) {
            saved = moveNote(move.block, move.pinned, move.position);
        }
        announceMove(saved ? `Moved ${move.block.title} to position ${move.position + 1} of ${blocks.length}.` : 'Reordering cancelled; order unchanged.');
        if (saved) render();
        else {
            // Restore the original DOM position after a cancelled preview.
            const siblings = sectionCards(move.originalPinned).filter(card => card !== move.card);
            sectionList(move.originalPinned).insertBefore(move.card, siblings[move.from] || null);
        }
        pinnedSection.classList.remove('drop-available'); list.classList.remove('drop-available');
        pinnedSection.hidden = !pinnedList.children.length;
        if (focus) document.querySelector(`[data-index="${blocks.indexOf(move.block)}"]${move.handle ? " .reorder-control" : ""}`)?.focus({ preventScroll: true });
        // Rebuilding the grid can temporarily shrink the page and clamp its scroll.
        // Preserve the release position, including any intentional drag-edge scrolling.
        window.scrollTo(x, y);
    }
    function placeMove(position, pinned = dragging?.pinned) {
        if (!dragging) return;
        const move = dragging;
        move.pinned = pinned;
        const cards = sectionCards(pinned);
        move.position = Math.max(0, Math.min(cards.length, position));
        move.placeholder.style.height = pinned ? (pinnedList.querySelector('.pinned-note:not(.dragging)')?.getBoundingClientRect().width || 104) + 'px' : move.card.getBoundingClientRect().height + 'px';
        sectionList(pinned).insertBefore(move.placeholder, cards[move.position] || null);
        if (move.pointerId === undefined) {
            move.placeholder.scrollIntoView({ block: 'nearest' });
            const rect = move.placeholder.getBoundingClientRect();
            move.card.style.left = `${rect.left}px`; move.card.style.top = `${rect.top}px`;
        }
        announceMove(`${move.block.title}: position ${move.position + 1} of ${blocks.length}. Space or Enter drops; Escape cancels.`);
    }
    function pointerDestination(x, y) {
        const move = dragging;
        if (!move) return false;
        const pinBounds = pinnedSection.getBoundingClientRect();
        const pinned = x >= pinBounds.left && x <= pinBounds.right && y >= pinBounds.top && y <= pinBounds.bottom;
        const target = sectionList(pinned), bounds = (pinned ? pinnedSection : list).getBoundingClientRect();
        const valid = x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom && y >= 0 && y <= innerHeight;
        move.valid = valid;
        move.placeholder.classList.toggle('invalid-drop', !valid);
        if (!valid) return false;
        if (pinned !== move.pinned) placeMove(sectionCards(pinned).length, pinned);
        const hole = move.placeholder.getBoundingClientRect();
        if (x >= hole.left && x <= hole.right && y >= hole.top && y <= hole.bottom) return true;
        const cards = sectionCards(pinned);
        let closest, distance = Infinity;
        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const dx = Math.max(rect.left - x, 0, x - rect.right);
            const dy = Math.max(rect.top - y, 0, y - rect.bottom);
            const score = dx * dx + dy * dy;
            if (score < distance) { distance = score; closest = { rect, index }; }
        });
        if (closest) {
            const { rect, index } = closest;
            const columns = getComputedStyle(target).gridTemplateColumns.split(' ').length;
            const after = y > rect.bottom || (y >= rect.top && (columns === 1 ? y > (rect.top + rect.bottom) / 2 : x > (rect.left + rect.right) / 2));
            const position = index + Number(after);
            if (position !== move.position) placeMove(position);
        }
        return true;
    }
    function startMove(block, card, handle, event) {
        if (editing || creating || activeFilter || priorityView || dragging) return;
        hidePinnedTooltip();
        const rect = card.getBoundingClientRect();
        const placeholder = document.createElement('div'); placeholder.className = 'drop-placeholder';
        placeholder.style.height = `${rect.height}px`; placeholder.setAttribute('aria-hidden', 'true');
        card.before(placeholder);
        const pinned = !!block.pinned, position = blocks.filter(item => !!item.pinned === pinned).indexOf(block);
        dragging = { block, card, handle, placeholder, from: position, position, pinned, originalPinned: pinned,
            pointerId: event?.pointerId, x: event?.clientX, y: event?.clientY, offsetX: (event?.clientX ?? rect.left) - rect.left,
            offsetY: (event?.clientY ?? rect.top) - rect.top, valid: true };
        card.style.width = `${rect.width}px`; card.style.height = `${rect.height}px`;
        card.style.left = `${rect.left}px`; card.style.top = `${rect.top}px`;
        card.classList.add('dragging'); handle?.setAttribute('aria-pressed', 'true');
        pinnedSection.hidden = false; pinnedSection.classList.add('drop-available'); list.classList.add('drop-available');
        (handle || card).focus({ preventScroll: true });
        if (event) {
            card.setPointerCapture(event.pointerId);
            const scroll = () => {
                if (!dragging) return;
                const move = dragging, bounds = list.getBoundingClientRect();
                if (move.x >= bounds.left && move.x <= bounds.right) {
                    const delta = move.y < 60 ? -14 : move.y > innerHeight - 60 ? 14 : 0;
                    if (delta) { window.scrollBy(0, delta); pointerDestination(move.x, move.y); }
                }
                move.frame = requestAnimationFrame(scroll);
            };
            dragging.frame = requestAnimationFrame(scroll);
        }
        announceMove(`Picked up ${block.title}, position ${dragging.from + 1} of ${blocks.length}. Use arrows to move; Escape cancels.`);
    }
    function cancelSurfacePickup() { clearTimeout(surfaceTimer); surfacePickup = null; }
    function beginSurfaceMove() {
        const pickup = surfacePickup; cancelSurfacePickup();
        if (!pickup || !pickup.card.isConnected) return;
        startMove(pickup.block, pickup.card, null, pickup.event);
        if (!dragging) return;
        dragging.surface = true; dragging.surfaceTouch = pickup.event.pointerType === 'touch';
        suppressSurfaceClickUntil = performance.now() + 700;
        window.getSelection()?.removeAllRanges();
    }
    document.addEventListener('pointerdown', () => { if (!dragging) suppressSurfaceClickUntil = 0; }, true);
    document.addEventListener('pointerdown', event => {
        cancelSurfacePickup();
        if (event.button !== 0 || !event.isPrimary || event.shiftKey || editing || creating || activeFilter || priorityView || dragging || event.defaultPrevented) return;
        const target = event.target, card = target.closest('.text-block, .pinned-note');
        if (!card || target.closest('.qr-view, .pinned-actions')) return;
        const control = target.closest('a, button, input, textarea, select, summary, [contenteditable], [role="button"]');
        if (control && !control.classList.contains('pinned-copy')) return;
        const block = blocks[Number(card.dataset.index)];
        if (!block) return;
        surfacePickup = {card, block, event};
        if (event.pointerType === 'touch') surfaceTimer = setTimeout(beginSurfaceMove, 400);
        else event.preventDefault();
    });
    document.addEventListener('pointermove', event => {
        const pickup = surfacePickup;
        if (!pickup || event.pointerId !== pickup.event.pointerId) return;
        if (!(event.buttons & 1)) { cancelSurfacePickup(); return; }
        const distance = Math.hypot(event.clientX-pickup.event.clientX,event.clientY-pickup.event.clientY);
        if (distance <= 8) return;
        if (event.pointerType === 'touch') { cancelSurfacePickup(); return; }
        beginSurfaceMove();
        if (dragging?.surface) {
            dragging.x=event.clientX; dragging.y=event.clientY;
            dragging.card.style.left=`${event.clientX-dragging.offsetX}px`; dragging.card.style.top=`${event.clientY-dragging.offsetY}px`;
            pointerDestination(event.clientX,event.clientY);
        }
    });
    document.addEventListener('pointerup', cancelSurfacePickup);
    document.addEventListener('pointercancel', cancelSurfacePickup);
    document.addEventListener('touchmove', event => { if (dragging?.surfaceTouch) event.preventDefault(); }, {passive:false});
    document.addEventListener('contextmenu', event => { if (surfacePickup?.event.pointerType === 'touch' || dragging?.surfaceTouch) event.preventDefault(); });
    document.addEventListener('click', event => {
        if (event.detail && (dragging?.surface || performance.now()<suppressSurfaceClickUntil)) { event.preventDefault(); event.stopImmediatePropagation(); return; }
        if (event.shiftKey && event.target.closest('.text-block, .pinned-note') && !event.target.closest('a, button, input, textarea, select, summary')) { event.stopPropagation(); }
    }, true);
    function wireReorder(block, card, handle) {
        card.tabIndex = -1;
        handle.addEventListener('pointerdown', event => {
            if (event.button !== 0 || !event.isPrimary || handle.disabled) return;
            event.preventDefault(); event.stopPropagation(); startMove(block, card, handle, event);
        });
        card.addEventListener('pointermove', event => {
            if (!dragging || dragging.pointerId !== event.pointerId) return;
            dragging.x = event.clientX; dragging.y = event.clientY;
            card.style.left = `${event.clientX - dragging.offsetX}px`; card.style.top = `${event.clientY - dragging.offsetY}px`;
            pointerDestination(event.clientX, event.clientY);
        });
        card.addEventListener('pointerup', event => {
            if (dragging?.pointerId !== event.pointerId) return;
            pointerDestination(event.clientX, event.clientY);
            const bounds = (dragging.pinned ? pinnedSection : list).getBoundingClientRect();
            const valid = dragging.valid && event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= Math.max(0, bounds.top) && event.clientY <= Math.min(innerHeight, bounds.bottom);
            endMove(valid);
        });
        for (const kind of ['pointercancel', 'lostpointercapture']) card.addEventListener(kind, event => { if (dragging?.card === card && event.target === card) endMove(); });
        handle.addEventListener('keydown', event => {
            if (handle.disabled) return;
            if (event.key === ' ' || event.key === 'Enter') {
                event.preventDefault(); if (event.repeat) return;
                if (dragging) endMove(true); else startMove(block, card, handle);
            } else if (dragging?.handle === handle && event.key.startsWith('Arrow')) {
                event.preventDefault();
                if (event.altKey && ['ArrowUp', 'ArrowDown'].includes(event.key)) { placeMove(0, event.key === 'ArrowUp'); return; }
                const columns = getComputedStyle(sectionList(dragging.pinned)).gridTemplateColumns.split(' ').length;
                const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }[event.key];
                placeMove(dragging.position + offset);
            } else if (dragging && (event.key === 'Escape' || event.key === 'Tab')) {
                if (event.key === 'Escape') event.preventDefault(); endMove();
            }
        });
    }
    document.addEventListener('keydown', event => { if (event.key === 'Escape') { cancelSurfacePickup(); if (dragging) { event.preventDefault(); endMove(); } } });
    window.addEventListener('blur', () => endMove(false, false));
    window.addEventListener('resize', () => endMove());
    document.addEventListener('visibilitychange', () => { if (document.hidden) endMove(false, false); });
    function render() {
        hidePinnedTooltip();
        disarmDelete();
        const focusedField = editorPanel.contains(document.activeElement) ? document.activeElement : null;
        const selection = focusedField && typeof focusedField.selectionStart === 'number' ? [focusedField.selectionStart, focusedField.selectionEnd, focusedField.selectionDirection] : null;
        const scrollPosition = [scrollX, scrollY];
        editorHome.prepend(editorPanel);
        for (const card of copyTimers.keys()) clearCopyFeedback(card);
        endMove(false, false);
        const focusedChip = chipTargets.get(document.activeElement);
        let restoredChip = null;
        const blockLinks = new Map(blocks.map(block => [block, linksIn(block.text)]));
        renderTagFilters();
        const matchesFilter = block => [...activeFilters].every(value => tags(block).includes(value.slice(4)));
        const matchingCount = blocks.filter(matchesFilter).length;
        const editingException = editing && !matchesFilter(editing);
        const displayBlocks = blocks.map((block, index) => ({ block, index }));
        if (priorityView) displayBlocks.sort((a, b) => priorityOf(a.block) - priorityOf(b.block) || a.index - b.index);
        for (const child of [...list.children]) if (child !== gameCard && child.id !== 'keep-awake') child.remove();
        pinnedList.replaceChildren();
        if (creating) {
            const draftCard = document.createElement('article'); draftCard.className = 'new-block-card';
            draftCard.setAttribute('aria-label', 'New block draft'); draftCard.append(editorPanel); list.append(draftCard);
            BlockFills.apply(draftCard, fillDraft.style === 'solid' ? null : fillDraft, selectedColor, fillDraft.opacities?.[0]);
        }
        const visibleBlocks = displayBlocks.filter(({ block }) => block === editing || matchesFilter(block));
        const hasPriority = priorityView && visibleBlocks.some(({ block }) => (!block.pinned || block === editing) && priorityOf(block) < Infinity);
        let divided = false;
        displayBlocks.forEach(({ block, index }) => {
            if (block !== editing && !matchesFilter(block)) return;
            if (block.pinned && block !== editing) { pinnedTile(block, index); return; }
            if (hasPriority && !divided && priorityOf(block) === Infinity) {
                const separator = document.createElement('div'); separator.className = 'priority-separator';
                separator.setAttribute('role', 'separator'); separator.setAttribute('aria-label', 'Other notes');
                separator.textContent = 'Other notes'; list.append(separator); divided = true;
            }
            if (block.codePin) openQR.add(block);
            const card = document.createElement('article'); card.className = 'text-block';
            card.title = 'Drag to move. Hold Shift to select text. On touch, hold briefly then drag.';
            card.style.backgroundColor = block.color; card.draggable = false;
            card.style.color = blockForeground(block);
            BlockFills.apply(card, block.fill, block.color, block.colorOpacity);
            card.dataset.index = index;
            if (block === editing) {
                card.classList.add('is-editing');
                card.setAttribute('aria-label', `${block.title} — Editing`);
                if (editingException) {
                    const exception = document.createElement('p'); exception.className = 'filter-exception';
                    exception.textContent = 'Shown outside the current filter'; card.append(exception);
                }
            }
            const heading = document.createElement('h2'); heading.className = 'block-title'; heading.textContent = block.title;
            const content = document.createElement('div'); content.className = 'text-content'; content.textContent = block.text;
            const actions = document.createElement('div'); actions.className = 'block-actions block-top-actions';
            const footer = document.createElement('div'); footer.className = 'block-footer';
            const codeActions = document.createElement('div'); codeActions.className = 'block-actions block-code-actions';
            const handle = button('Reorder', () => {}); handle.className = 'reorder-control';
            handle.setAttribute('aria-label', `Reorder ${block.title}`);
            handle.setAttribute('aria-describedby', 'reorder-help'); handle.setAttribute('aria-pressed', 'false');
            handle.disabled = !!editing || creating || !!activeFilter || priorityView;
            handle.title = priorityView ? 'Switch off Priority to arrange notes.' : editing || creating ? 'Finish editing before reordering.' : activeFilter ? 'Clear the tag filter to reorder.' : 'Drag to reorder, or use Space and arrow keys.';
            wireReorder(block, card, handle);
            footer.append(codeActions, handle);
            actions.append(actionButton(block === editing ? 'Duplicate' : 'Copy', () => {
                if (block === editing) duplicateDraft(); else copy(block.text, card);
            }), actionButton(block === editing ? 'Save' : 'Edit', () => {
                if (block === editing) { saveDraft(); return; }
                beginEdit(block);
            }), actionButton(block === editing ? 'Cancel' : 'Delete', () => {
                if (block === editing) { $('#cancel-edit').click(); return; }
                confirmDelete(block, actions.querySelector('[data-label="Delete"]'));
            }));
            card.prepend(actions);
            if (block === editing && component === 'color') actions.querySelector('[data-label="Save"]').hidden = true;
            card.append(heading);
            if (block === editing) card.append(editorPanel);
            card.append(content);
            const colorLabel = button(block.color.toUpperCase(), () => {
                const opacity = block.fill?.opacities?.[0] ?? block.colorOpacity ?? 1;
                if (!editing || component === 'color') {
                    fillDraft.opacities ??= fillDraft.colors.map(() => 1);
                    fillDraft.opacities[0] = opacity;
                    if (editing) savePickedColor(block.color); else chooseColor(block.color);
                    renderFillControls();
                } else { creatorColor = block.color; creatorFill.opacities ??= creatorFill.colors.map(() => 1); creatorFill.opacities[0] = opacity; notify('Color selected for the next new block. Edit Color to change this note.'); }
            });
            colorLabel.className = 'note-color-value'; colorLabel.draggable = false;
            colorLabel.setAttribute('aria-label', `Use note color ${block.color.toUpperCase()}`);
            colorLabel.title = 'Use this color for the note being created or edited';
            colorLabel.addEventListener('dragstart', event => { event.preventDefault(); event.stopPropagation(); });
            card.append(colorLabel);
            if (block.tags.length) {
                const chips = document.createElement('ul'); chips.className = 'block-tags';
                chips.setAttribute('aria-label', 'Tags');
                block.tags.forEach(tag => {
                    const item = document.createElement('li');
                    const key = tag.toLowerCase();
                    const value = 'tag:' + key;
                    const chip = button(tag, () => {
                        chip.focus({ preventScroll: true });
                        toggleTag(value);
                        render();
                    });
                    chip.className = 'tag-chip'; chip.draggable = false;
                    chip.setAttribute('aria-label', `Filter by tag ${tag}`);
                    chip.setAttribute('aria-pressed', String(activeFilters.has(value)));
                    chipTargets.set(chip, { block, key });
                    chip.addEventListener('dragstart', event => { event.preventDefault(); event.stopPropagation(); });
                    if (focusedChip?.block === block && focusedChip.key === key) restoredChip = chip;
                    item.append(chip); chips.append(item);
                });
                card.append(chips);
            }
            const urls = blockLinks.get(block);
            if (urls.length) {
                const links = document.createElement('div'); links.className = 'block-links';
                const label = document.createElement('h3'); label.textContent = 'Detected links';
                links.append(label, linkList(urls));
                card.append(links);
            }
            card.append(footer);
            const qrButton = actionButton(openQR.has(block) ? 'Hide QR/Barcode' : 'Show QR/Barcode', () => {
                if (openQR.has(block)) {
                    closeQR(block);
                } else {
                    openQR.add(block); card.insertBefore(qrView(block), footer);
                    card.querySelector('.qr-view select').focus({ preventScroll: true });
                }
                presentAction(qrButton, openQR.has(block) ? 'Hide QR/Barcode' : 'Show QR/Barcode');
                qrButton.setAttribute('aria-expanded', String(openQR.has(block)));
            });
            qrButton.setAttribute('aria-expanded', String(openQR.has(block)));
            codeActions.append(qrButton);
            const pinButton = actionButton(block.pinned ? 'Unpin note' : 'Pin note', () => changePinned(block));
            pinButton.classList.add('note-pin'); pinButton.disabled = !!editing || creating;
            codeActions.append(pinButton);
            if (openQR.has(block)) card.insertBefore(qrView(block), footer);
            card.addEventListener('click', () => { if (block !== editing) copy(block.text, card); });
            card.addEventListener('dragstart', event => event.preventDefault());
            list.append(card);
        });
        pinnedSection.hidden = !pinnedList.children.length;
        $('#empty-state').hidden = !!list.querySelector('.text-block, .new-block-card') || !!pinnedList.children.length;
        $('#empty-state').textContent = activeFilter ? 'No notes match all selected tags. Remove a tag or choose All.' : 'No notes to show. Choose New block.';
        $('#block-count').textContent = `${matchingCount} of ${blocks.length} blocks${editingException ? ' match the filter (+1 editing block)' : ''}`;
        if (focusedChip) (restoredChip || $('#all-tags')).focus({ preventScroll: true });
        if (focusedField?.isConnected && !editorPanel.hidden) {
            focusedField.focus({ preventScroll: true });
            if (selection) focusedField.setSelectionRange(...selection);
        }
        window.scrollTo(...scrollPosition);
    }
    function draftValue() {
        if ((!editing || component === 'color') && !validColorDraft()) return null;
        if ((!editing || component === 'text') && !text.value.trim()) { notify('Enter some text first.'); text.focus({ preventScroll: true }); return null; }
        const values = { title: title.value.trim() || 'Untitled', text: text.value, tags: normalizeTags([tagInput.value]), color: selectedColor };
        if (editing && component !== 'color') return { ...editing, title: values.title, text: values.text, tags: values.tags };
        return withFill(editing ? { ...editing, color: selectedColor } : values);
    }
    function duplicateDraft() {
        if (!editing) return;
        const value = draftValue(); if (!value) return;
        delete value.codePin;
        if (storageBlocked) { notify('Saved data could not be read. Recover it before duplicating notes.'); return; }
        const source = editing, x = scrollX, y = scrollY;
        const next = [...blocks]; next.splice(blocks.indexOf(source) + 1, 0, value);
        if (!write('textBlocks', JSON.stringify(next))) return;
        blocks = next; render();
        list.querySelector(`[data-index="${blocks.indexOf(source)}"] [data-label="Duplicate"]`)?.focus({ preventScroll: true });
        window.scrollTo(x, y); notify('Draft duplicated. Original note is still being edited.');
    }
    function saveDraft(keepEditing = false) {
        if (!editing && !creating) return false;
        const value = draftValue(); if (!value) return false;
        const x = scrollX, y = scrollY;
        let changedPin = false;
        if (editing?.codePin) {
            value.codePin = resolvedPin(value, editing.codePin);
            changedPin = value.codePin.payload !== editing.codePin.payload;
        }
        if (storageBlocked) { notify('Saved data could not be read. Recover it before saving notes.'); return false; }
        const next = editing ? blocks.map(block => block === editing ? value : block) : [...blocks, value];
        if (!write('textBlocks', JSON.stringify(next))) return false;
        if (editing) {
            if (!value.fill) delete editing.fill;
            if (value.colorOpacity === undefined) delete editing.colorOpacity;
            if (value.textColor === undefined) delete editing.textColor;
            Object.assign(editing, value);
        } else blocks.push(value);
        if (editing && keepEditing) { loadBlockDraft(); draftBaseline = rawDraft(); render(); focusComponent(); }
        else if (editing) finishEditing();
        else { resetEditor(); render(); $('#new-block').focus({ preventScroll: true }); }
        notify('Saved.');
        if (changedPin) notify('Pinned link was removed. The code now uses the first remaining link or full text.');
        window.scrollTo(x, y);
        return true;
    }
    add.addEventListener('click', () => saveDraft());
    $('#cancel-edit').addEventListener('click', cancelEditing);
    text.addEventListener('input', updateDetectedLinks);
    $('#all-tags').addEventListener('click', () => { activeFilters.clear(); activeFilter = ''; render(); });
    compactFilters.addEventListener('change', render);
    function withFill(value) {
        if (fillDraft.textColor) value.textColor = fillDraft.textColor; else delete value.textColor;
        const opacity = fillDraft.opacities?.[0] ?? 1;
        if (opacity !== 1) value.colorOpacity = opacity; else delete value.colorOpacity;
        if (fillDraft.style === 'solid') delete value.fill;
        else value.fill = BlockFills.validate(fillDraft);
        return value;
    }
    function validColorDraft() {
        return noteColorControl.valid() && (!fillDraft.textColor || textColorControl.valid()) && [...editorPanel.querySelectorAll('[data-stop-hex], [data-opacity-number]')].every(field => field.reportValidity());
    }
    function opacityControl(index) {
        const row = document.createElement('div'); row.className = 'opacity-row';
        const label = document.createElement('label'); label.textContent = 'Opacity';
        const slider = document.createElement('input'); slider.type = 'range'; slider.min = 0; slider.max = 100; slider.step = 1;
        slider.id = `color-opacity-${index}`; label.htmlFor = slider.id;
        const number = document.createElement('input'); number.type = 'number'; number.min = 0; number.max = 100; number.step = 1; number.required = true;
        number.id = `color-opacity-value-${index}`; number.dataset.opacityNumber = index;
        for (const field of [slider, number]) { field.value = Math.round((fillDraft.opacities?.[index] ?? 1) * 100); field.setAttribute('aria-label', `Color ${index + 1} opacity percent`); field.title = `Color ${index + 1} opacity (%)`; }
        const percent = document.createElement('span'); percent.textContent = '%';
        function accept(source) {
            if (!source.checkValidity()) { number.setAttribute('aria-invalid', 'true'); return; }
            number.setAttribute('aria-invalid', 'false');
            slider.value = number.value = source.value;
            fillDraft.opacities ??= fillDraft.colors.map(() => 1);
            fillDraft.opacities[index] = Number(source.value) / 100;
            savePickedColor(selectedColor);
        }
        slider.addEventListener('input', () => accept(slider)); number.addEventListener('input', () => accept(number));
        row.append(label, slider, number, percent); return row;
    }
    function colorMoveControls(index) {
        const controls = document.createElement('span'); controls.className = 'color-move-controls';
        for (const [direction, offset, symbol] of [['up', -1, '↑'], ['down', 1, '↓']]) {
            const destination = index + offset;
            if (destination < 0 || destination >= fillDraft.colors.length) continue;
            const control = button(symbol, () => {
                if (!validColorDraft()) return;
                [fillDraft.colors[index], fillDraft.colors[destination]] = [fillDraft.colors[destination], fillDraft.colors[index]];
                if (fillDraft.opacities) [fillDraft.opacities[index], fillDraft.opacities[destination]] = [fillDraft.opacities[destination], fillDraft.opacities[index]];
                chooseColor(fillDraft.colors[0]); renderFillControls(); savePickedColor(selectedColor);
                ($(`#move-color-${destination}-${direction}`) || $(`#move-color-${destination}-${direction === 'up' ? 'down' : 'up'}`))?.focus({preventScroll:true});
            });
            control.id = `move-color-${index}-${direction}`;
            control.setAttribute('aria-label', `Move color ${index + 1} ${direction}`); control.title = `Move color ${index + 1} ${direction}`;
            controls.append(control);
        }
        return controls;
    }
    function renderFillControls() {
        $('#text-color-mode').value = fillDraft.textColor ? 'custom' : 'auto';
        $('#text-color-custom').hidden = !fillDraft.textColor;
        textColorControl?.set(fillDraft.textColor || blockForeground(withFill({ color: selectedColor })));
        $('#primary-color-row .opacity-row')?.remove();
        $('#primary-color-row').append(opacityControl(0));
        $('#note-fill-style').value = fillDraft.style;
        const holder = $('#fill-colors'); holder.replaceChildren();
        const multi = fillDraft.style !== 'solid';
        $('#fill-directions').hidden = !multi;
        document.querySelectorAll('[data-fill-direction]').forEach(control => control.setAttribute('aria-pressed', String(control.dataset.fillDirection === (fillDraft.direction || 'horizontal'))));
        $('#add-fill-color').hidden = !multi || fillDraft.colors.length >= 4;
        $('#primary-color-row .color-move-controls')?.remove();
        if (multi) $('#primary-color-row .opacity-row').before(colorMoveControls(0));
        if (multi) fillDraft.colors.slice(1).forEach((color, offset) => {
            const index = offset + 1, row = document.createElement('div'); row.className = 'fill-color-row';
            const label = document.createElement('label'); label.textContent = `Color ${index + 1}`;
            const picker = document.createElement('input'); picker.type = 'color'; picker.value = color;
            picker.id = `fill-color-${index}`; label.htmlFor = picker.id;
            picker.title = `Color ${index + 1}`;
            const value = document.createElement('input'); value.type = 'text'; value.value = color;
            value.className = 'hex-input'; value.spellcheck = false; value.dataset.stopHex = index;
            value.id = `fill-color-${index}-hex`; value.setAttribute('aria-label', `Color ${index + 1} HEX`);
            value.title = `Color ${index + 1} HEX`;
            const error = document.createElement('span'); error.className = 'color-error'; error.id = `fill-color-${index}-error`; error.setAttribute('aria-live', 'polite');
            value.setAttribute('aria-describedby', error.id);
            function accept(color) {
                value.setCustomValidity(''); value.setAttribute('aria-invalid', 'false'); error.textContent = '';
                fillDraft.colors[index] = color; value.value = color; picker.value = color;
                if (validColorDraft()) savePickedColor(selectedColor);
            }
            value.addEventListener('input', () => {
                const match = value.value.trim().match(/^#?([\da-f]{6})$/i);
                if (!match) {
                    const message = 'Enter six HEX digits.'; value.setCustomValidity(message); value.setAttribute('aria-invalid', 'true'); error.textContent = message; return;
                }
                accept('#' + match[1].toUpperCase());
            });
            picker.addEventListener('input', () => {
                accept(picker.value.toUpperCase());
            });
            row.append(label, picker, value, colorMoveControls(index));
            if (fillDraft.colors.length > 2) {
                const remove = button('×', () => { if (!validColorDraft()) return; fillDraft.colors.splice(index, 1); fillDraft.opacities?.splice(index, 1); renderFillControls(); savePickedColor(selectedColor); $('#add-fill-color').focus({ preventScroll: true }); });
                remove.setAttribute('aria-label', `Remove color ${index + 1}`); remove.title = `Remove color ${index + 1}`; row.append(remove);
            }
            row.append(opacityControl(index)); holder.append(row, error);
        });
    }
    $('#note-fill-style').addEventListener('change', () => {
        if (!validColorDraft()) { $('#note-fill-style').value = fillDraft.style; return; }
        fillDraft.style = $('#note-fill-style').value; renderFillControls(); savePickedColor(selectedColor);
    });
    document.querySelectorAll('[data-fill-direction]').forEach(control => control.addEventListener('click', () => {
        if (!validColorDraft()) return;
        fillDraft.direction = control.dataset.fillDirection; renderFillControls(); savePickedColor(selectedColor);
    }));
    $('#add-fill-color').addEventListener('click', () => {
        if (fillDraft.colors.length >= 4 || !validColorDraft()) return;
        fillDraft.colors.push('#808080'); fillDraft.opacities?.push(1); renderFillControls(); savePickedColor(selectedColor);
        $(`#fill-color-${fillDraft.colors.length - 1}`).focus({ preventScroll: true });
    });
    function savePickedColor(color) {
        chooseColor(color);
        if (!validColorDraft()) return;
        if (creating) BlockFills.apply(list.querySelector('.new-block-card'), fillDraft.style === 'solid' ? null : fillDraft, selectedColor, fillDraft.opacities?.[0]);
        if (!editing || component !== 'color') return;
        if (storageBlocked) { notify('Saved data could not be read. Recover it before saving colors.'); return; }
        const value = withFill({ ...editing, color });
        if (!write('textBlocks', JSON.stringify(blocks.map(block => block === editing ? value : block)))) return;
        editing.color = color;
        if (value.textColor) editing.textColor = value.textColor; else delete editing.textColor;
        if (value.colorOpacity !== undefined) editing.colorOpacity = value.colorOpacity; else delete editing.colorOpacity;
        if (value.fill) editing.fill = value.fill; else delete editing.fill;
        draftBaseline = rawDraft();
        // Keep the native picker and keyboard focus intact during continuous input.
        const card = list.querySelector('.is-editing');
        if (card) {
            card.style.backgroundColor = color; card.style.color = blockForeground(editing);
            BlockFills.apply(card, editing.fill, color, editing.colorOpacity);
            const label = card.querySelector('.note-color-value');
            label.textContent = color; label.setAttribute('aria-label', `Use note color ${color}`);
        }
        notify('Color saved.');
    }
    noteColorControl = colorControl('note-color', '#F8F8F8', savePickedColor);
    textColorControl = colorControl('text-color', '#000000', color => { fillDraft.textColor = color; savePickedColor(selectedColor); });
    $('#text-color-mode').addEventListener('change', () => {
        const mode = $('#text-color-mode').value;
        // Auto explicitly discards an incomplete custom HEX; other invalid fields still block switching.
        if (mode === 'auto') textColorControl.set(fillDraft.textColor || '#000000');
        if (!validColorDraft()) { $('#text-color-mode').value = fillDraft.textColor ? 'custom' : 'auto'; return; }
        if (mode === 'auto') delete fillDraft.textColor;
        else fillDraft.textColor = blockForeground(withFill({ color: selectedColor }));
        renderFillControls(); savePickedColor(selectedColor);
    });
    const backgroundColor = opaqueHex(read('preferredColor'), '#F0F0F0');
    const backgroundControl = colorControl('background-color', backgroundColor, color => {
        document.body.style.backgroundColor = color; write('preferredColor', color);
    });
    document.body.style.backgroundColor = backgroundColor;
    function applySurfaceColor(color) {
        document.documentElement.style.setProperty('--surface-color', color);
        document.documentElement.style.setProperty('--surface-text', foregroundFor(color));
        blocks.forEach((block, index) => {
            const card = document.querySelector(`[data-index="${index}"]`);
            if (card) card.style.color = blockForeground(block);
        });
    }
    const surfaceColor = opaqueHex(read('surfaceColor'), '#FFFFFF');
    const surfaceControl = colorControl('surface-color', surfaceColor, color => { applySurfaceColor(color); write('surfaceColor', color); });
    applySurfaceColor(surfaceColor);
    const palettes = {
        classic: ['#F0F0F0', '#FFFFFF', '#F8F8F8'],
        coffeeblocks: ['#38281F', '#E8D8C3', '#C6A27A'],
        midnight: ['#141B29', '#25324A', '#DCE5F2'],
        sage: ['#D5DED2', '#F1F4EB', '#B9CCA9']
    };
    $('#color-preset').addEventListener('change', () => {
        const palette = palettes[$('#color-preset').value]; if (!palette) return;
        const [background, surface, note] = palette;
        backgroundControl.set(background); surfaceControl.set(surface);
        if (editing && component === 'color') savePickedColor(note);
        else if (editing) creatorColor = note;
        else chooseColor(note);
        document.body.style.backgroundColor = background; applySurfaceColor(surface);
        write('preferredColor', background); write('surfaceColor', surface);
    });
    for (const id of ['background-color-picker', 'background-color-hex', 'surface-color-picker', 'surface-color-hex', 'note-color-picker', 'note-color-hex']) {
        $(`#${id}`).addEventListener('input', () => { $('#color-preset').value = ''; });
    }
    let tagWidth = 0;
    new ResizeObserver(entries => {
        const width = entries[0].contentRect.width;
        if (Math.abs(width - tagWidth) > 1) { tagWidth = width; renderTagFilters(); }
    }).observe(filter);
    const densitySlider = $('#density-slider');
    const savedDensity = Number(read('preferredColumns'));
    let preferredDensity = Number.isSafeInteger(savedDensity) && savedDensity >= 1 ? savedDensity : 3;
    let effectiveDensity = 0;
    function updateDensity() {
        const gap = parseFloat(getComputedStyle(list).columnGap) || 15;
        const maximum = compactFilters.matches ? 1 : Math.max(1, Math.floor((list.clientWidth + gap) / (280 + gap)));
        const effective = Math.min(preferredDensity, maximum);
        if (effective !== effectiveDensity) endMove(false, false);
        effectiveDensity = effective;
        densitySlider.max = maximum; densitySlider.value = effective;
        densitySlider.setAttribute('aria-valuetext', `${effective} ${effective === 1 ? 'column' : 'columns'}`);
        $('#density-value').textContent = effective;
        densitySlider.title = `Columns: ${effective} of ${maximum} available`;
        list.style.setProperty('--columns', effective);
        requestAnimationFrame(() => {
            for (const block of blocks) {
                const view = qrViews.get(block);
                if (view?.element.isConnected && view.format === 'barcode' && view.width !== view.element.clientWidth - 24) view.refresh();
            }
        });
    }
    densitySlider.addEventListener('input', () => {
        endMove(false, false);
        preferredDensity = Number(densitySlider.value);
        write('preferredColumns', String(preferredDensity)); updateDensity();
    });
    const densityObserver = new ResizeObserver(updateDensity);
    densityObserver.observe(list);
    compactFilters.addEventListener('change', updateDensity);
    updateDensity();
    const backupDialog = $('#backups-dialog');
    const backupStatus = message => { $('#backup-status').textContent = message; };
    let pendingImport = null;
    let importVersion = 0;
    let backdropPress = null;
    let backdropClick = false;
    function outsideBackups(event) {
        const bounds = backupDialog.getBoundingClientRect();
        return event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
    }
    function closeBackups() {
        cancelImport(); backdropPress = null; backdropClick = false; backupDialog.close();
    }
    backupDialog.addEventListener('pointerdown', event => {
        backdropClick = false;
        backdropPress = event.isPrimary && event.button === 0 && outsideBackups(event) ? event.pointerId : null;
    });
    backupDialog.addEventListener('pointerup', event => {
        backdropClick = backdropPress === event.pointerId && outsideBackups(event);
        backdropPress = null;
    });
    backupDialog.addEventListener('pointercancel', () => { backdropPress = null; backdropClick = false; });
    backupDialog.addEventListener('click', event => {
        const dismiss = backdropClick && event.target === backupDialog && outsideBackups(event);
        backdropClick = false;
        if (dismiss) { event.preventDefault(); event.stopPropagation(); closeBackups(); }
    });
    function cancelImport() {
        importVersion++;
        pendingImport = null;
        $('#import-preview').hidden = true;
        $('#file-input').value = '';
        $('#replace-import').disabled = true;
    }
    $('#backups-button').addEventListener('click', () => {
        cancelImport(); backupStatus(''); backupDialog.showModal(); $('#export-button').focus();
    });
    $('#close-backups').addEventListener('click', closeBackups);
    backupDialog.addEventListener('close', () => {
        if (backupDialog.open) return;
        cancelImport(); backdropPress = null; backdropClick = false; $('#backups-button').focus({ preventScroll: true });
    });
    backupDialog.addEventListener('cancel', () => cancelImport());
    $('#cancel-import').addEventListener('click', () => {
        cancelImport(); backupStatus('Import cancelled. Notes and draft kept.'); $('#import-button').focus();
    });
    $('#export-button').addEventListener('click', () => {
        try {
        const url = URL.createObjectURL(new Blob([JSON.stringify(blocks, null, 2)], { type: 'application/json' }));
        const link = document.createElement('a'); link.href = url; link.download = 'text-blocks-backup.json';
        document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
        backupStatus(`Download requested for ${blocks.length} saved notes. Unsaved drafts are excluded.`);
        } catch { backupStatus('Export failed. Please try again.'); }
    });
    $('#import-button').addEventListener('click', () => $('#file-input').click());
    $('#file-input').addEventListener('change', async event => {
        const file = event.target.files[0];
        if (!file) return;
        cancelImport();
        const version = importVersion;
        backupStatus('Reading backup…');
        try {
            const imported = validate(JSON.parse(await file.text()));
            if (version !== importVersion) return;
            pendingImport = imported;
            $('#import-summary').textContent = `${file.name}: ${imported.length} valid notes. Replaces ${blocks.length} current notes${storageBlocked ? ' and unreadable saved data' : ''}.`;
            $('#import-preview').hidden = false;
            $('#replace-import').disabled = false;
            backupStatus('Backup validated. Review before replacing.');
            $('#cancel-import').focus();
        } catch {
            if (version !== importVersion) return;
            backupStatus('Invalid backup. Expected a JSON array of notes with text, optional title and color, and optional tags as an array of strings. Notes and draft kept.');
            $('#import-button').focus();
        }
    });
    $('#replace-import').addEventListener('click', () => {
        if (!pendingImport) return;
        if (!write('textBlocks', JSON.stringify(pendingImport))) {
            backupStatus('Could not save the backup in this browser. Existing notes and draft were kept. Export current notes, or free storage and try Replace again.');
            return;
        }
        blocks = pendingImport; storageBlocked = false; resetEditor(); render(); cancelImport();
        backupStatus(`Imported ${blocks.length} notes.`); notify(`Imported ${blocks.length} notes.`);
        $('#import-button').focus();
    });
    $('#clear-button').addEventListener('click', () => {
        if (!confirm('Delete all text blocks? Export a backup first to keep them.')) return;
        blocks = []; storageBlocked = false; resetEditor(); save(); render();
    });
    const saved = read('textBlocks');
    if (saved !== null) {
        try { blocks = validate(JSON.parse(saved)); }
        catch { storageBlocked = true; notify('Saved data could not be read and has been left untouched. Import a valid backup to recover.'); }
    }
    iconMode = read('actionIconMode') === 'true'; updateActionStyle();
    chooseColor(selectedColor); render();
});
