'use strict';
(() => {
    const panel = document.querySelector('#keep-awake');
    const toggle = document.querySelector('#keep-awake-toggle');
    const button = document.querySelector('#wake-start');
    const status = document.querySelector('#wake-status');
    const video = document.querySelector('#wake-video');
    let generation = 0, active = false, lock = null;
    const available = () => !panel.hidden && document.visibilityState === 'visible';
    function release(sentinel) { if (sentinel) Promise.resolve(sentinel.release()).catch(() => {}); }
    function stop(message = 'Inactive. Press Start to keep this screen awake.') {
        generation++;
        active = false;
        const previous = lock; lock = null;
        release(previous);
        video.pause();
        video.currentTime = 0;
        video.hidden = true;
        button.textContent = 'Start';
        button.setAttribute('aria-pressed', 'false');
        status.textContent = message;
    }
    async function start() {
        if (!available() || active) return;
        active = true;
        const token = ++generation;
        const current = () => token === generation && active && available();
        button.textContent = 'Stop';
        button.setAttribute('aria-pressed', 'true');
        status.textContent = 'Starting…';
        if (navigator.wakeLock?.request) {
            try {
                const acquired = await navigator.wakeLock.request('screen');
                if (!current()) { release(acquired); return; }
                lock = acquired;
                acquired.addEventListener('release', () => {
                    if (lock === acquired) stop('Screen wake lock released. Press Start to try again.');
                });
                if (acquired.released) { stop('Screen wake lock released. Press Start to try again.'); return; }
                status.textContent = 'Screen wake lock active.';
                return;
            } catch (_) { if (!current()) return; }
        }
        if (!video.canPlayType('video/webm')) { stop('Unsupported: no usable wake lock or local video fallback.'); return; }
        try {
            video.muted = true;
            video.hidden = false;
            await video.play();
            if (!current()) {
                // Stop already paused this attempt. Do not pause a newer Start.
                if (!active) { video.pause(); video.currentTime = 0; video.hidden = true; }
                return;
            }
            status.textContent = 'Video fallback playing. Keeping the screen awake is not guaranteed.';
        } catch (_) {
            if (current()) stop('Unable to start. Wake lock or video playback was blocked. Press Start to retry.');
        }
    }
    video.addEventListener('error', () => { if (active && !lock) stop('Local video fallback failed. Press Start to retry.'); });
    video.addEventListener('pause', () => { if (active && !lock && !video.hidden && video.paused) stop('Video fallback stopped. Press Start to try again.'); });
    button.addEventListener('click', () => { if (active) stop(); else start(); });
    function show(visible) {
        if (!visible) stop();
        panel.hidden = !visible;
        toggle.setAttribute('aria-pressed', String(visible));
        toggle.setAttribute('aria-expanded', String(visible));
    }
    toggle.addEventListener('click', () => show(panel.hidden));
    document.querySelector('#wake-collapse').addEventListener('click', () => { show(false); toggle.focus(); });
    document.addEventListener('visibilitychange', () => { if (!available()) stop(); });
    window.addEventListener('pagehide', () => stop());
    new MutationObserver(() => { if (panel.hidden && active) stop(); }).observe(panel, {attributes: true, attributeFilter: ['hidden']});
})();
