'use strict';
async function testInlineDelete() {
    const q=s=>d.querySelector(s), del=()=>q('[data-label="Delete"]');
    const key=async value=>{window.testKey=value;await until(()=>window.testKey===null,'delete keyboard');};
    await importJSON(JSON.stringify([{title:'First',text:'One',tags:['a']},{title:'Second',text:'Two',tags:['b']}]));
    let nativeConfirms=0; w.confirm=()=>{nativeConfirms++;return true;};
    const control=del(), font=w.getComputedStyle(control).font, rect=control.getBoundingClientRect();
    control.click();
    check(control.textContent==='Certain?' && stored().length===2 && nativeConfirms===0,'delete: first click arms inline confirmation without popup or deletion');
    check(w.getComputedStyle(control).font===font && control.getBoundingClientRect().width===rect.width && control.getBoundingClientRect().height===rect.height,'delete: confirmation retains font and button dimensions');
    await key('Escape'); check(control.textContent==='Delete' && stored().length===2,'delete: Escape disarms without deleting');
    control.focus();await key('Enter');
    const repeated=new w.KeyboardEvent('keydown',{key:'Enter',repeat:true,bubbles:true,cancelable:true}); control.dispatchEvent(repeated);
    check(repeated.defaultPrevented && stored().length===2,'delete: held-key repeat cannot confirm');
    await key('Space');
    check(stored().length===1 && stored()[0].title==='Second' && nativeConfirms===0,'delete: second native activation removes exactly the armed note');
    del().click();q('#new-block').focus();check(del().textContent==='Delete','delete: blur disarms');
    del().click();q('.block-title').dispatchEvent(new w.PointerEvent('pointerdown',{bubbles:true,pointerType:'touch'}));
    check(del().textContent==='Delete' && stored().length===1,'delete: outside touch disarms');
    del().click();q('#priority-toggle').click();check(del().textContent==='Delete','delete: view change disarms');q('#priority-toggle').click();
    if(q('#action-style-button').getAttribute('aria-pressed')!=='true')q('#action-style-button').click();
    check(!!del().querySelector('svg') && del().classList.contains('icon-action') && del().getAttribute('aria-label')==='Delete','delete: icon mode uses accessible Delete icon');
    del().click();check(del().textContent==='Certain?' && !del().querySelector('svg'),'delete: icon mode confirmation remains text');
    const before=JSON.stringify(stored()), setItem=w.Storage.prototype.setItem;
    w.Storage.prototype.setItem=()=>{throw Error('Full');};
    try {del().click();} finally {w.Storage.prototype.setItem=setItem;}
    check(JSON.stringify(stored())===before && q('.text-block') && !!del().querySelector('svg') && status().includes('Could not save'),'delete: failed persistence retains note and restores Delete icon');
    del().click();check(stored().length===1,'delete: retry requires confirmation again');del().click();
    check(stored().length===0,'delete: confirmed retry deletes after recovery');
    q('#action-style-button').click();await reload();
    check(stored().length===0,'delete: deletion survives reload');
    await importJSON(JSON.stringify([{title:'A',text:'A'},{title:'B',text:'B'}]));
    const deletes=[...d.querySelectorAll('[data-label="Delete"]')];deletes[0].click();deletes[1].click();
    check(deletes[0].textContent==='Delete' && deletes[1].textContent==='Certain?' && stored().length===2,'delete: only one note can be armed');
    q('#all-tags').click();check([...d.querySelectorAll('[data-label="Delete"]')].every(el=>el.textContent==='Delete'),'delete: rebuilding collection clears armed state');
    frame.style.width='320px';await new Promise(r=>setTimeout(r,50));del().click();
    check(d.documentElement.scrollWidth<=w.innerWidth && del().textContent==='Certain?','delete: narrow confirmation fits');
    await key('Escape'); frame.style.width='1200px';await reload();
}
