'use strict';
async function testMiddleLink() {
    const q=s=>d.querySelector(s);
    await importJSON(JSON.stringify([
        {title:'Normal link',text:'First (https://example.com/first?q=1). Then https://example.org/second',tags:['work']},
        {title:'Pinned link',text:'https://example.net/pinned https://example.net/later',pinned:true},
        {title:'No link',text:'Just text. javascript:alert(1) mailto:test@example.com'},
        {title:'Pinned no link',text:'Nothing to open',pinned:true}
    ]));await reload();
    const calls=[],copies=[],nativeOpen=w.open;
    w.open=(...args)=>{calls.push(args);return null;};
    Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async value=>copies.push(value)}});
    const card=index=>q(`[data-index="${index}"]`);
    function event(target,type,options={}) {
        const e=new w.MouseEvent(type,{bubbles:true,cancelable:true,button:1,clientX:10,clientY:10,...options});target.dispatchEvent(e);return e;
    }
    function middle(target) { const down=event(target,'mousedown');event(target,'mouseup');const aux=event(target,'auxclick');return {down,aux}; }
    middle(card(0).querySelector('.block-title'));
    check(calls.length===1 && calls[0].join('|')==='https://example.com/first?q=1|_blank|noopener,noreferrer','middle link: normal title opens first normalized URL in isolated new tab');
    middle(card(1).querySelector('.pinned-copy span'));
    check(calls.length===2 && calls[1][0]==='https://example.net/pinned' && !copies.length,'middle link: pinned title opens first URL without copying');
    for(const index of [2,3]) {
        const target=card(index).querySelector(index===2?'.text-content':'.pinned-copy');
        const {down,aux}=middle(target);
        check(!down.defaultPrevented && !aux.defaultPrevented && calls.length===2,`middle link: no-link ${index===2?'normal':'pinned'} note keeps browser defaults`);
    }
    const nested=[...card(0).querySelectorAll('button,a'),card(1).querySelector('summary')];
    for(const target of nested){const {down,aux}=middle(target);check(!down.defaultPrevented && !aux.defaultPrevented,'middle link: nested control or actual link keeps native behavior');}
    check(calls.length===2 && !copies.length,'middle link: controls do not invoke block shortcut or copy');
    card(0).querySelector('[data-label="Show QR/Barcode"]').click();
    middle(card(0).querySelector('.qr-view'));
    check(calls.length===2,'middle link: code overlay excluded');
    card(0).querySelector('[data-label="Edit"]').click();
    middle(q('#new-text'));middle(q('.is-editing .block-title'));
    check(calls.length===2,'middle link: editing card and text field excluded');q('#cancel-edit').click();
    const target=card(0).querySelector('.text-content');
    event(target,'mousedown');event(target,'mousemove',{clientX:40});event(target,'mouseup',{clientX:40});event(target,'auxclick',{clientX:40});
    check(calls.length===2,'middle link: movement suppresses navigation');
    event(target,'mousedown');card(1).dispatchEvent(new w.PointerEvent('pointercancel',{bubbles:true}));event(target,'mouseup');event(target,'auxclick');
    check(calls.length===2,'middle link: cancelled gesture does not navigate');
    event(target,'mousedown');event(card(1),'mouseup');event(card(1),'auxclick');
    check(calls.length===2,'middle link: cross-card release does not navigate');
    const handle=card(0).querySelector('.reorder-control');handle.dispatchEvent(new w.KeyboardEvent('keydown',{key:' ',bubbles:true}));
    middle(target);handle.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    event(target,'auxclick');check(calls.length===2,'middle link: active or cancelled reorder never opens a link');
    card(0).querySelector('.text-content').click();card(1).querySelector('.pinned-copy').click();await new Promise(r=>setTimeout(r,20));
    check(copies.length===2 && copies[0].startsWith('First (') && copies[1].startsWith('https://example.net/pinned'),'middle link: primary clicks still copy exact bodies');
    frame.style.position='fixed';frame.style.inset='0';frame.style.width='1200px';await new Promise(r=>setTimeout(r,40));
    for(const index of [0,1]) {
        const target=card(index).querySelector(index===0?'.block-title':'.pinned-copy');target.scrollIntoView({block:'center'});
        const r=target.getBoundingClientRect(),f=frame.getBoundingClientRect();
        const count=calls.length;
        for(const type of ['mousePressed','mouseReleased']){window.testPointer={type,button:'middle',x:f.left+frame.clientLeft+r.left+r.width/2,y:f.top+frame.clientTop+r.top+r.height/2};await until(()=>window.testPointer===null,'native middle click');}
        check(calls.length===count+1 && copies.length===2,`middle link: native middle click opens exactly once for ${index?'pinned':'normal'} note`);
    }
    w.open=nativeOpen;frame.style.position='';frame.style.inset='';await reload();
}
