'use strict';
async function testGameUndo() {
    const key='copyblocks.connectFour.v1', q=s=>d.querySelector(s), saved=()=>JSON.parse(w.localStorage.getItem(key));
    const scores=()=>Object.fromEntries(['easy','medium','hard'].map(level=>[level,{wins:0,losses:0,draws:0}]));
    let pending;
    async function seed(moves,extra={}) {
        w.localStorage.setItem(key,JSON.stringify({moves,difficulty:'medium',scores:scores(),...extra}));
        w.localStorage.setItem('copyblocks.connectFour.visible','false');await reload();
        pending=null;w.Worker=class {constructor(){pending=this;}postMessage(){}terminate(){this.stopped=true;}};
        q('#connect-four-toggle').click();
    }
    const undo=()=>q('#game-undo').click();
    const notes=w.localStorage.getItem('textBlocks');
    await seed([]);
    check(q('#game-undo').disabled,'undo: disabled before first move');
    q('#game-board button').click();const stale=pending;
    undo();
    check(saved().moves.length===0 && saved().undoUsed && stale.stopped,'undo: pending CPU cancelled and first move rewound');
    stale.onmessage({data:3});
    check(saved().moves.length===0 && q('#game-undo').disabled,'undo: stale CPU result and repeat activation cannot add moves');
    undo();check(saved().undoUsed,'undo: allowance consumed once');
    q('#game-collapse').click();q('#connect-four-toggle').click();
    q('#game-difficulty').value='hard';q('#game-difficulty').dispatchEvent(new w.Event('change'));await reload();
    check(q('#game-undo').disabled && saved().undoUsed,'undo: reload visibility and difficulty do not restore allowance');
    q('#game-new').click();check(!saved().undoUsed && !saved().moves.length,'undo: New game restores allowance');
    await seed([0,1,2,3]);undo();
    check(saved().moves.join(',')==='0,1' && !q('#game-board button').disabled,'undo: completed pair returns to previous human decision');
    await seed([0,1]);
    const before=w.localStorage.getItem(key), nativeSet=w.Storage.prototype.setItem;
    w.Storage.prototype.setItem=function(k,v){if(k===key)throw Error('full');return nativeSet.call(this,k,v);};
    undo();w.Storage.prototype.setItem=nativeSet;
    check(w.localStorage.getItem(key)===before && !q('#game-undo').disabled && q('#game-storage').textContent.includes('unchanged'),'undo: failed save leaves game and allowance intact');
    undo();check(saved().moves.length===0 && saved().undoUsed,'undo: failed save can be retried');
    const loss=[6,0,6,1,5,2,5,3], win=[0,1,0,1,0,2,0];
    const lossScores=scores();lossScores.medium.losses=4;lossScores.easy.wins=2;
    await seed(loss,{scores:lossScores,roundScore:'losses'});undo();
    check(saved().moves.length===6 && saved().scores.medium.losses===3 && saved().scores.easy.wins===2 && !q('.game-winning'),'undo: loss can be reopened and only its score is reversed');
    const winScores=scores();winScores.medium.wins=1;
    await seed(win,{scores:winScores,roundScore:'wins'});undo();
    check(saved().moves.length===6 && saved().scores.medium.wins===0,'undo: winning human move can be rewound');
    q('#game-board button').click();
    check(saved().scores.medium.wins===1 && saved().undoUsed && saved().roundScore==='wins','undo: replayed result counts once without another Undo');
    await reload();check(saved().scores.medium.wins===1 && q('#game-undo').disabled,'undo: finished replay survives reload without double scoring');
    await seed(win,{scores:winScores,roundScore:'wins'});q('#game-reset-scores').click();await reload();undo();
    check(saved().scores.medium.wins===0 && saved().moves.length===6,'undo: score reset prevents subtracting a cleared result');
    await seed(win,{scores:winScores});undo();
    check(saved().undoUsed && saved().scores.medium.wins===0,'undo: legacy completed round gets one Undo and score correction');
    // Construct a legal sequence for a full-board draw, respecting each column's final stack.
    const target=Array.from({length:42},(_,at)=>(Math.floor(at/7)%2?[2,2,1,1,2,2,1]:[1,1,2,2,1,1,2])[at%7]);
    function drawSequence(heights=Array(7).fill(0),moves=[]) {
        if(moves.length===42)return moves;
        for(let col=0;col<7;col++)if(heights[col]<6 && target[(5-heights[col])*7+col]===moves.length%2+1){
            const next=heights.slice();next[col]++;const result=drawSequence(next,[...moves,col]);if(result)return result;
        }
    }
    const drawMoves=drawSequence(),drawScores=scores();drawScores.medium.draws=1;
    await seed(drawMoves,{scores:drawScores,roundScore:'draws'});undo();
    check(saved().moves.length===40 && saved().scores.medium.draws===0 && [...d.querySelectorAll('#game-board button')].some(b=>!b.disabled),'undo: full-board draw returns to playable position');
    await seed([0,1]);q('#game-undo').focus();window.testKey='Enter';await until(()=>window.testKey===null,'Undo keyboard');
    check(saved().undoUsed && d.activeElement.matches('#game-board button'),'undo: native keyboard activation restores board focus');
    await seed([0,1]);frame.style.width='320px';frame.style.position='fixed';frame.style.inset='0';await new Promise(r=>setTimeout(r,60));
    q('#game-undo').scrollIntoView({block:'center'});const r=q('#game-undo').getBoundingClientRect(),f=frame.getBoundingClientRect();
    check(r.height>=44 && d.documentElement.scrollWidth<=w.innerWidth,'undo: touch control fits narrow game layout');
    for(const type of ['touchStart','touchEnd']){window.testPointer={type,x:f.left+frame.clientLeft+r.left+r.width/2,y:f.top+frame.clientTop+r.top+r.height/2};await until(()=>window.testPointer===null,'Undo touch');}
    check(saved().undoUsed && saved().moves.length===0,'undo: native touch activates once');
    check(w.localStorage.getItem('textBlocks')===notes,'undo: notes remain unchanged');
    q('#game-collapse').click();w.localStorage.removeItem(key);frame.style.width='1200px';frame.style.position='';frame.style.inset='';await reload();
}
