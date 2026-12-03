'use strict';
async function testPaletteSwap() {
    const q = s => d.querySelector(s), tap = s => q(s).click();
    const colors = ['#123456', '#ABCDEF', '#CC8844', '#559977'];
    const input = (s,v) => { q(s).value=v; q(s).dispatchEvent(new w.Event('input',{bubbles:true})); };
    for(const count of [2,3,4]) {
        const palette=colors.slice(0,count);
        await importJSON(JSON.stringify([{title:'Move colors',text:'Exact body',tags:['keep'],color:palette[0],fill:{style:'dots',direction:'diagonal-up',colors:palette}}]));
        tap('[data-label="Edit"]');tap('[data-component="color"]');
        check(!q('#reverse-fill-colors') && !q('#move-color-0-up') && !q(`#move-color-${count-1}-down`) && d.querySelectorAll('.color-move-controls button').length===2*(count-1),`moves: correct end and middle controls for ${count} colors`);
        const before=JSON.stringify(stored());
        for(let index=0;index<count-1;index++) {
            tap(`#move-color-${index}-down`);
            check(stored()[0].fill.colors[index+1]===colors[0] && d.activeElement.id.startsWith(`move-color-${index+1}-`),`moves: color and focus move down to ${index+2} of ${count}`);
        }
        check(stored()[0].fill.direction==='diagonal-up' && stored()[0].fill.style==='dots' && stored()[0].text==='Exact body' && stored()[0].tags[0]==='keep',`moves: ${count} stops preserve orientation style and content`);
        for(let index=count-1;index>0;index--)tap(`#move-color-${index}-up`);
        check(JSON.stringify(stored())===before && q('#note-color-hex').value===colors[0],`moves: upward moves restore exact ${count}-color palette`);
    }
    const beforeKeys=JSON.stringify(stored());
    for(const [key,selector] of [['Enter','#move-color-0-down'],['Space','#move-color-1-up']]) {
        q(selector).focus();window.testKey=key;await until(()=>window.testKey===null,'native palette move');
        check(d.activeElement.closest('.color-move-controls'),`moves: native ${key} retains control focus`);
    }
    check(JSON.stringify(stored())===beforeKeys,'moves: native down then up restores palette');
    for(const direction of ['horizontal','vertical','diagonal-down','diagonal-up']) {
        tap(`[data-fill-direction="${direction}"]`);tap('#move-color-0-down');
        check(stored()[0].fill.direction===direction,`moves: preserves ${direction} orientation`);tap('#move-color-1-up');
    }
    const originalSet=w.Storage.prototype.setItem,beforeFailure=JSON.stringify(stored());
    w.Storage.prototype.setItem=()=>{throw Error('Full');};
    try{tap('#move-color-0-down');}finally{w.Storage.prototype.setItem=originalSet;}
    check(JSON.stringify(stored())===beforeFailure && q('#note-color-hex').value===colors[1] && status().includes('Could not save'),'moves: failed write retains saved palette and retryable moved draft');
    tap('#done-edit');tap('#draft-save');
    check(stored()[0].fill.colors.join()===[colors[1],colors[0],colors[2],colors[3]].join() && !q('.is-editing'),'moves: failed move can be saved through draft recovery');
    await reload();check(stored()[0].color===colors[1],'moves: reorder survives reload');
    await importJSON(JSON.stringify(stored()));check(stored()[0].fill.colors[0]===colors[1],'moves: backup import retains reordered palette');
    tap('[data-label="Edit"]');tap('[data-component="color"]');
    input('#note-color-hex','#12');const valid=JSON.stringify(stored());tap('#move-color-0-down');
    check(JSON.stringify(stored())===valid && q('#note-color-hex').value==='#12','moves: invalid primary HEX blocks movement without losing input');
    tap('#cancel-edit');
    tap('#new-block');input('#new-text','Draft palette');
    check(!q('.color-move-controls'),'moves: Solid has no movement controls');
    q('#note-fill-style').value='smooth';q('#note-fill-style').dispatchEvent(new w.Event('change'));
    input('#note-color-picker','#123456');input('#fill-color-1','#abcdef');tap('#move-color-0-down');
    check(stored().length===1 && q('#note-color-hex').value==='#ABCDEF','moves: creation reorder stays unsaved');
    for(const width of [1200,320]) {
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,50));
        const picker=q('#note-color-picker').getBoundingClientRect(),arrow=q('#move-color-0-down').getBoundingClientRect();
        check(arrow.left>=picker.right && Math.abs(arrow.top-picker.top)<=8 && arrow.height>=24 && arrow.width<=32 && d.documentElement.scrollWidth<=w.innerWidth,`moves: small controls beside picker fit ${width}px`);
    }
    tap('#add-button');check(stored()[1].fill.colors.join()==='#ABCDEF,#123456','moves: Add saves reordered creation palette');
    tap('[data-index="1"] [data-label="Edit"]'); tap('[data-component="color"]');
    check(!q('#fill-preview'), 'palette: separate live preview is removed');
    input('#fill-color-1-hex', 'a1b2c3');
    check(stored()[1].fill.colors[1] === '#A1B2C3' && q('#fill-color-1').value === '#a1b2c3' && q('#fill-color-1-hex').value === '#A1B2C3', 'palette: Color 2 HEX normalizes synchronizes and saves');
    const savedHex = JSON.stringify(stored()); input('#fill-color-1-hex', '#12');
    check(JSON.stringify(stored()) === savedHex && q('#fill-color-1-hex').getAttribute('aria-invalid') === 'true', 'palette: incomplete secondary HEX leaves saved color unchanged');
    tap('#move-color-0-down'); check(q('#fill-color-1-hex').value === '#12' && JSON.stringify(stored()) === savedHex, 'palette: invalid secondary HEX blocks swap');
    tap('[data-component="text"]'); check(q('#draft-dialog').open, 'palette: invalid secondary HEX participates in draft protection');
    tap('#draft-save'); check(q('.is-editing') && q('#fill-color-1-hex').value === '#12', 'palette: Save cannot discard invalid secondary HEX');
    input('#fill-color-1', '#123456'); check(q('#fill-color-1-hex').value === '#123456' && q('#fill-color-1-hex').getAttribute('aria-invalid') === 'false', 'palette: secondary picker fixes invalid HEX');
    const savedBeforeFailure = JSON.stringify(stored());
    w.Storage.prototype.setItem = () => { throw new Error('Full'); };
    try { input('#fill-color-1-hex', '#556677'); } finally { w.Storage.prototype.setItem = originalSet; }
    check(JSON.stringify(stored()) === savedBeforeFailure && q('#fill-color-1-hex').value === '#556677', 'palette: secondary HEX storage failure retains draft');
    input('#fill-color-1-hex', '#556677'); tap('#add-fill-color'); tap('#add-fill-color');
    input('#fill-color-2-hex', '#334455'); input('#fill-color-3-hex', '#667788');
    check(stored()[1].fill.colors.slice(1).join() === '#556677,#334455,#667788', 'palette: all secondary HEX inputs save independently');
    const rows = [...d.querySelectorAll('.fill-color-row')];
    check(rows.every(row => Math.abs(row.querySelector('input[type=color]').getBoundingClientRect().top - row.querySelector('.hex-input').getBoundingClientRect().top) <= 8) && d.documentElement.scrollWidth <= w.innerWidth, 'palette: picker and HEX remain single-line above compact opacity at narrow width');
    check(q('#primary-color-row label').getBoundingClientRect().width <= 1 && q('#note-color-picker').labels.length === 1 && q('#fill-color-1-hex').getAttribute('aria-label') === 'Color 2 HEX', 'palette: narrow labels collapse but accessible names remain');
    tap('#done-edit');
    frame.style.width = '1200px'; await reload();
}
