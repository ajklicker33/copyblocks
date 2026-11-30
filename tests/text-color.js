'use strict';
async function testTextColor() {
    const q = s => d.querySelector(s), tap = s => q(s).click();
    const input = (s,v) => { q(s).value=v; q(s).dispatchEvent(new w.Event('input',{bubbles:true})); };
    const mode = value => { q('#text-color-mode').value=value; q('#text-color-mode').dispatchEvent(new w.Event('change')); };
    const edit = () => { tap('[data-index="0"] [data-label="Edit"]'); tap('[data-component="color"]'); };
    const note = {title:'Foreground',text:'Readable text https://example.com',tags:['keep'],color:'#FFFFFF'};
    await importJSON(JSON.stringify([note])); edit();
    check(q('#text-color-mode').value === 'auto' && q('#text-color-custom').hidden, 'foreground: legacy notes default to Auto');
    mode('custom'); input('#text-color-hex','aB1234');
    check(stored()[0].textColor === '#AB1234' && q('#text-color-picker').value === '#ab1234', 'foreground: custom HEX normalizes synchronizes and saves');
    check(['.block-title','.text-content','.block-links a'].every(s=>w.getComputedStyle(q(s)).color==='rgb(171, 18, 52)'), 'foreground: title body and links share custom color');
    const before = JSON.stringify(stored()); input('#text-color-hex','#12'); tap('#reverse-fill-colors');
    check(JSON.stringify(stored())===before && q('#text-color-hex').getAttribute('aria-invalid')==='true', 'foreground: incomplete HEX retains saved data');
    tap('[data-component="text"]'); tap('#draft-save');
    check(q('[data-component="color"]').getAttribute('aria-pressed')==='true', 'foreground: invalid HEX cannot save and switch');
    input('#text-color-picker','#223344');
    const setItem=w.Storage.prototype.setItem; w.Storage.prototype.setItem=()=>{throw Error('Full');};
    try { input('#text-color-hex','#445566'); } finally { w.Storage.prototype.setItem=setItem; }
    check(stored()[0].textColor==='#223344' && q('#text-color-hex').value==='#445566', 'foreground: failed write keeps retryable draft and saved foreground');
    input('#text-color-hex','#445566'); tap('#cancel-edit');
    check(!('textColor' in stored()[0]) && w.getComputedStyle(q('.text-content')).color==='rgb(0, 0, 0)', 'foreground: Cancel restores original Auto');
    edit(); mode('custom'); input('#text-color-hex','#778899'); tap('#done-edit'); await reload();
    check(stored()[0].textColor==='#778899', 'foreground: Done and reload retain custom color');
    await importJSON(JSON.stringify(stored())); edit(); mode('auto');
    check(!('textColor' in stored()[0]), 'foreground: Auto removes override metadata');
    q('#text-color-mode').focus(); window.testKey='Escape'; await until(()=>window.testKey===null,'foreground Escape');
    check(stored()[0].textColor==='#778899', 'foreground: Escape restores custom color after Auto selection');
    edit(); tap('.is-editing [data-label="Duplicate"]');
    check(stored()[1].textColor==='#778899', 'foreground: duplication preserves override'); tap('#cancel-edit');
    for (const value of [null, 123, '#123', '#12345678', 'red']) {
        await previewImport(JSON.stringify([{...note,textColor:value}]));
        check(q('#import-preview').hidden, `foreground: rejects invalid imported override ${JSON.stringify(value)}`); tap('#close-backups');
    }
    for (const style of ['smooth','dithered','dots']) for (const direction of ['horizontal','vertical','diagonal-down','diagonal-up']) {
        await importJSON(JSON.stringify([{...note,textColor:'#103050',fill:{style,direction,colors:['#FFFFFF','#BBCCDD','#AABBCC'],opacities:[.2,1,.6]}}]));
        check(['.block-title','.text-content','.block-links'].every(s=>w.getComputedStyle(q(s)).backgroundColor==='rgba(0, 0, 0, 0)'), `foreground: ${style} ${direction} has no prose backplates`);
    }
    edit(); tap('#reverse-fill-colors'); tap('.is-editing .note-color-value');
    check(stored()[0].textColor==='#103050', 'foreground: fill reversal and color reuse preserve text choice');
    for (const width of [1200,768,320]) {
        frame.style.width=width+'px'; await new Promise(r=>setTimeout(r,60));
        check(d.documentElement.scrollWidth<=w.innerWidth && q('#text-color-hex').getBoundingClientRect().width>40, `foreground: custom controls fit ${width}px`);
    }
    tap('#done-edit');
    await importJSON(JSON.stringify([{...note,color:'#000000',colorOpacity:0}]));
    input('#surface-color-hex','#000000');
    check(w.getComputedStyle(q('.text-content')).color==='rgb(255, 255, 255)', 'foreground: Auto accounts for transparent fill on dark surface');
    input('#surface-color-hex','#FFFFFF');
    check(w.getComputedStyle(q('.text-content')).color==='rgb(0, 0, 0)', 'foreground: Auto refreshes when surface becomes light');
    edit(); mode('custom'); input('#text-color-hex','#123456'); tap('#done-edit'); input('#surface-color-hex','#000000');
    check(w.getComputedStyle(q('.text-content')).color==='rgb(18, 52, 86)', 'foreground: changing surface never overrides Custom');
    tap('[data-label="Show QR/Barcode"]');
    check(w.getComputedStyle(q('.qr-view')).backgroundColor==='rgb(255, 255, 255)' && w.getComputedStyle(q('.qr-view')).color==='rgb(34, 34, 34)', 'foreground: QR controls keep independent readable surface');
    input('#surface-color-hex','#FFFFFF');
    tap('#new-block'); input('#new-text','Custom draft'); mode('custom'); input('#text-color-hex','#556677');
    check(stored().length===1,'foreground: new-block choice remains a draft'); tap('#add-button');
    check(stored()[1].textColor==='#556677','foreground: Add persists new-block text color');
    frame.style.width='1200px'; await reload();
}
