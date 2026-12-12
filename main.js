const SAVE_KEY='ll2anos_v7';


const G={done:[],unlocked:[1],stickers:[],total:10,rewardPhase:1,mute:false,musicOn:true,blood:true,albumChestOpened:false,finalOpened:false,stars:{},totalBlocks:0,bestOvertakes:0};


const PHASE_NAMES={1:'Comida pro Luck',2:'Na Estrada',3:'Escudo Saxão',4:'A Festa',5:'Nosso Final',6:'Série Juntas',7:'Fotinha',8:'Mensagem Secreta'};


const PHASE_PHRASE={1:'Cada refeição do Luck é um cuidado nosso.',2:'A estrada passa — a gente fica.',3:'A Inglaterra resiste — como a gente.',4:'Segredos à meia-luz… só nossos.',5:'Dois anos. E o melhor ainda está por vir.',6:'Uma série, dois controles, zero briga.',7:'O enquadramento perfeito só existe com você.',8:'As palavras certas, no momento certo.'};


const PHASE_PHRASE_PERFECT={1:'Corte perfeito. Luck aprovou com o rabo.',2:'Três ultrapassagens e a mão na sua.',3:'Nenhum viking passou. Herói saxão.',4:'Invisível na festa — só ela te vê.',5:'História completa. Eu te amo.',6:'Sincronizados do começo ao fim.',7:'Foto perfeita. Vai pro álbum eterno.',8:'Mensagem entregue. Coração recebido.'};


const WAVE_NAMES={1:'Invasão',2:'Escudo',3:'Última linha'};


const BUBBLE={0:'ARROZ',1:'FRANGO',2:'PANELA',3:'LEGUME',4:'PANELA',5:'OVO',6:'MISTURAR',7:'POTE'};


/* 2 figurinhas por fase — baseadas nas fotos reais (pixeladas via CSS) */


const PACKS={


 1:[{id:1,name:'BEIJO FOGOS',file:'stickers/fogos1.png'},{id:2,name:'LÍNGUA',file:'stickers/lingua.png'}],


 2:[{id:3,name:'RUA DE NOITE',file:'stickers/rua.png'},{id:4,name:'ÓCULOS',file:'stickers/oculos.png'}],


 3:[{id:5,name:'FANTASIA',file:'stickers/fantasia.png'},{id:6,name:'FORMATURA',file:'stickers/formatura.png'}],


 4:[{id:7,name:'SELFIE',file:'stickers/selfie.png'},{id:8,name:'IGREJA',file:'stickers/igreja.png'}],


};


const ALL_STICKERS=Object.values(PACKS).flat();


const ALBUM_GOAL=11;


const RADIO={25:'Cuidado na estrada...',50:'Metade do caminho!',75:'Quase chegando...'};





function load(){try{const d=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(!d)return;Object.assign(G,{endSeen:!!d.endSeen,tries:d.tries||{},done:d.done||[],unlocked:d.unlocked||[1],stickers:d.stickers||[],mute:!!d.mute,musicOn:d.musicOn!==false,blood:d.blood!==false,albumChestOpened:!!d.albumChestOpened,finalOpened:!!d.finalOpened,stars:d.stars||{},totalBlocks:d.totalBlocks||0,bestOvertakes:d.bestOvertakes||0});}catch(_){}}


function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({endSeen:G.endSeen,tries:G.tries,done:G.done,unlocked:G.unlocked,stickers:G.stickers,mute:G.mute,musicOn:G.musicOn,albumChestOpened:G.albumChestOpened,finalOpened:G.finalOpened,stars:G.stars,blood:G.blood,totalBlocks:G.totalBlocks,bestOvertakes:G.bestOvertakes}));}catch(_){}}





const SFX={


  ctx:null,musicTimer:null,


  ensure(){if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(AC)this.ctx=new AC();}if(this.ctx?.state==='suspended')this.ctx.resume();},


  tone(f,d,type,vol,slide){if(G.mute)return;this.ensure();if(!this.ctx)return;const t=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(vol||.05,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(this.ctx.destination);o.start(t);o.stop(t+d);},


  ok(){this.tone(520,.08,'square',.05);setTimeout(()=>this.tone(720,.1,'square',.05),70);},


  bad(){this.tone(180,.15,'sawtooth',.04,90);},


  hit(){this.tone(200,.06,'square',.05);},


  win(){this.tone(400,.1,'square',.05);setTimeout(()=>this.tone(520,.1,'square',.05),100);setTimeout(()=>this.tone(680,.18,'square',.06),200);},


  bite(){this.tone(180,.08,'sawtooth',.05,90);},


  open(){this.tone(300,.08,'triangle',.05);setTimeout(()=>this.tone(500,.12,'triangle',.05),80);},


  click(){this.tone(600,.04,'square',.03);},


  pass(){this.tone(600,.06,'square',.06);setTimeout(()=>this.tone(800,.1,'square',.06),60);},


  block(){this.tone(300,.08,'triangle',.06);},


  horn(){this.tone(400,.1,'square',.06);setTimeout(()=>this.tone(350,.12,'square',.05),80);},


  knife(){this.tone(800,.04,'square',.04);this.tone(200,.08,'sawtooth',.03);},


  knifePerfect(){this.tone(900,.05,'square',.05);setTimeout(()=>this.tone(1200,.08,'square',.04),40);},


  grunt(){this.tone(90,.12,'sawtooth',.05,60);},


  startMusic(){if(G.mute||!G.musicOn||this.musicTimer)return;this.ensure();let s=0;this.musicTimer=setInterval(()=>{if(G.mute||!G.musicOn)return;this.tone([262,294,330,349,330,294][s%6],.35,'triangle',.018);s++;},700);},


  stopMusic(){if(this.musicTimer)clearInterval(this.musicTimer);this.musicTimer=null;},


};





const $=s=>document.querySelector(s);


const $$=s=>document.querySelectorAll(s);


function view(id){$$('.view').forEach(v=>v.classList.remove('active'));document.getElementById(id)?.classList.add('active');}


function burst(x,y){const layer=$('#fx');if(!layer)return;const cols=['#ff8c42','#5dd39e','#ff6b9d','#ffd700','#7ec8ff'];for(let i=0;i<10;i++){const p=document.createElement('div');p.className='pt';const a=(i/10)*Math.PI*2;const d=14+Math.random()*26;p.style.left=x+'px';p.style.top=y+'px';p.style.background=cols[i%5];p.style.setProperty('--x',Math.cos(a)*d+'px');p.style.setProperty('--y',Math.sin(a)*d+'px');layer.appendChild(p);setTimeout(()=>p.remove(),500);}}


function showTip(id,ms=6500){const el=document.getElementById(id);if(!el)return;el.classList.remove('fade');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.add('fade'),ms);}


function uniqueCount(){return new Set(G.stickers.map(s=>s.id)).size;}


function setStars(phase,n){if(n>(G.stars[phase]||0)){G.stars[phase]=n;save();}}


function allThreeStars(){return [1,2,3,4,5,6,7,8].every(p=>(G.stars[p]||0)>=3);}


function mapCelebrate(name){const el=document.createElement('div');el.className='map-celebrate';el.textContent='★★★ '+(name||'')+'!';document.body.appendChild(el);setTimeout(()=>el.remove(),1400);}





let pendingRewardPhase=null;


function showResult(phase,stars,criteria){


  const prev=G.stars[phase]||0;setStars(phase,stars);


  $('#result-stars').textContent='★'.repeat(stars)+'☆'.repeat(3-stars);


  $('#result-title').textContent=PHASE_NAMES[phase]||'';


  const phrase=$('#result-phrase');


  if(phrase) phrase.textContent = (stars>=3 && PHASE_PHRASE_PERFECT[phase]) ? PHASE_PHRASE_PERFECT[phase] : (PHASE_PHRASE[phase]||'');


  const ul=$('#result-crit');ul.innerHTML='';


  criteria.forEach(c=>{const li=document.createElement('li');li.className=c.ok?'ok':'no';li.textContent=(c.ok?'✓ ':'✗ ')+c.text;ul.appendChild(li);});


  pendingRewardPhase=phase;SFX.win();view('result');


  if(stars>=3&&prev<3)setTimeout(()=>mapCelebrate(PHASE_NAMES[phase]),400);


}


$('#btn-result-next').onclick=()=>{SFX.click();const phase=pendingRewardPhase;G.rewardPhase=phase;view('reward');resetReward();};





function refreshMap(){


  $$('.node').forEach(n=>{


    const l=+n.dataset.l,ico=n.querySelector('.node-ico'),name=n.querySelector('b');


    n.classList.remove('lock','open','done');


    if(G.done.includes(l)){


      n.classList.add('done');


      const stars=G.stars[l]||0;


      if(name)name.textContent=(PHASE_NAMES[l]||'')+(stars?' '+'★'.repeat(stars):'');


      if(ico)ico.innerHTML=`<img src="${SPR.star}" alt="">`;


    }else if(G.unlocked.includes(l)){


      n.classList.add('open');if(name)name.textContent=PHASE_NAMES[l];


      const icons={1:'cook',2:'car',3:'sword',4:'fang',5:'heart',6:'star',7:'moon',8:'sword'};


      if(ico&&SPR[icons[l]])ico.innerHTML=`<img src="${SPR[icons[l]]}" alt="">`;


    }else{n.classList.add('lock');if(name)name.textContent='???';if(ico)ico.innerHTML=`<img src="${SPR.lock}" alt="">`;}


  });


  const goal=$('#map-star-goal'),master=$('#map-master');


  if(allThreeStars()){if(goal)goal.textContent='MESTRE: ★★★ em todas!';if(master)master.classList.remove('hide');}


  else{if(goal)goal.textContent='Meta: ★★★ em todas as fases';if(master)master.classList.add('hide');}


  const seal=$('#story-seal');


  if(seal){ if(G.done.includes(8)) seal.classList.remove('hide'); else seal.classList.add('hide'); }


  const hon=$('#map-honor'); if(hon) hon.textContent='Bloqueios totais: '+(G.totalBlocks||0);


  const st=$('#map-streak'); if(st) st.textContent='Recorde ultrapassagens: '+(G.bestOvertakes||0);


}


function showMapRecap(){


  const el=$('#map-recap'); if(!el) return;


  const parts=[];


  if(G.done.includes(1)) parts.push('Luck ✓');


  if(G.done.includes(2)) parts.push('Estrada ✓');


  if(G.done.includes(3)) parts.push('Guerra ✓');


  if(G.done.includes(4)) parts.push('Festa ✓');


  if(G.done.includes(5)) parts.push('Mamulengo ✓');


  if(G.done.includes(6)) parts.push('Fogos ✓');


  if(G.done.includes(7)) parts.push('Igreja ✓');


  if(G.done.includes(8)) parts.push('Formatura ✓');


  if(!parts.length) return;


  el.textContent = parts.join(' · ');


  el.classList.remove('hide');


  setTimeout(()=>el.classList.add('hide'), 1800);


}


function unlockNext(phase){if(!G.done.includes(phase))G.done.push(phase);if(phase<8&&!G.unlocked.includes(phase+1))G.unlocked.push(phase+1);save();refreshMap();}
function finishPhase(phase,stars,criteria){unlockNext(phase);showResult(phase,stars,criteria);}





$('#btn-start').onclick=()=>{SFX.click();SFX.startMusic();refreshMap();view('map');};


$('#btn-album').onclick=()=>{SFX.click();drawAlbum();view('album');};


$('#btn-settings').onclick=()=>{SFX.click();syncSettingsUI();view('settings');};


$('#btn-settings-back').onclick=()=>{SFX.click();view('map');};


$('#btn-back').onclick=()=>{SFX.click();view('map');};


$('#btn-back-road').onclick=()=>{SFX.click();stopRoad();view('map');};


$('#btn-back-war').onclick=()=>{SFX.click();stopWar();view('map');};


$('#btn-back-party').onclick=()=>{SFX.click();stopParty();view('map');};


$('#btn-back-finale').onclick=()=>{SFX.click();view('map');};


$('#btn-album-back').onclick=()=>{SFX.click();view('map');};


$('#btn-to-map').onclick=()=>{SFX.click();refreshMap();view('map');showMapRecap();};


$('#btn-to-album').onclick=()=>{SFX.click();drawAlbum();view('album');};


function syncSettingsUI(){


  $('#btn-mute').textContent=G.mute?'MUDO':'LIGADO';


  $('#btn-music').textContent=G.musicOn?'LIGADA':'DESLIGADA';


  const bb=$('#btn-blood'); if(bb) bb.textContent=G.blood?'LIGADO':'DESLIGADO';


}


$('#btn-blood')?.addEventListener('click',()=>{ G.blood=!G.blood; save(); syncSettingsUI(); SFX.click(); });


$('#btn-mute').onclick=()=>{G.mute=!G.mute;if(G.mute)SFX.stopMusic();else if(G.musicOn)SFX.startMusic();save();syncSettingsUI();SFX.click();};


$('#btn-music').onclick=()=>{G.musicOn=!G.musicOn;if(!G.musicOn)SFX.stopMusic();else if(!G.mute)SFX.startMusic();save();syncSettingsUI();SFX.click();};


$('#btn-reset').onclick=()=>{if(!confirm('Apagar todo o progresso?'))return;localStorage.removeItem(SAVE_KEY);G.done=[];G.unlocked=[1];G.stickers=[];G.stars={};G.albumChestOpened=false;G.finalOpened=false;save();refreshMap();SFX.bad();view('map');};


$$('.node').forEach(n=>{n.onclick=()=>{if(n.classList.contains('lock'))return;SFX.click();const l=n.dataset.l;if(l==='1'){startKitchen();view('kitchen');}if(l==='2'){startRoad();view('road');}if(l==='3'){startWar();view('war');}if(l==='4'){startParty();view('party');};};});





/* ========== TIMING / HOLD MINIGAMES ========== */


let timingCB=null,timingRaf=0,timingPos=0,timingDir=1;


function openTiming(title,cb){


  timingCB=cb;timingPos=0;timingDir=1;


  $('#timing-title').textContent=title;


  $('#timing').classList.remove('hide');


  const needle=$('#timing-needle');


  const knife=$('#knife');


  if(knife){ knife.textContent='/'; knife.style.transform='rotate(-25deg)'; }


  function tick(){


    timingPos+=timingDir*1.8;


    if(timingPos>=100){timingPos=100;timingDir=-1;}


    if(timingPos<=0){timingPos=0;timingDir=1;}


    needle.style.left=timingPos+'%';


    if(knife){


      knife.style.left=timingPos+'%';


      // 2 frames: up / down by zone


      if(timingPos>=40 && timingPos<=60){ knife.textContent='—'; knife.style.transform='rotate(10deg)'; }


      else { knife.textContent='/'; knife.style.transform='rotate(-25deg)'; }


    }


    timingRaf=requestAnimationFrame(tick);


  }


  cancelAnimationFrame(timingRaf);tick();


}


function resolveTiming(){


  if(!timingCB)return;


  cancelAnimationFrame(timingRaf);


  const ok=timingPos>=40&&timingPos<=60;


  $('#timing').classList.add('hide');


  const cb=timingCB;timingCB=null;


  if(ok){SFX.knifePerfect();cb(true);}else{SFX.knife();cb(false);}


}


$('#timing').addEventListener('pointerdown',e=>{e.preventDefault();resolveTiming();});





let holdCB=null,holdVal=0,holdRaf=0,holding=false;


function openHold(title,hint,ms,cb){


  holdCB=cb;holdVal=0;holding=false;


  $('#hold-title').textContent=title;


  $('#hold-hint').textContent=hint||'Mantenha pressionado';


  $('#hold-fill').style.width='0%';


  $('#hold-ov').classList.remove('hide');


  const need=ms||700;


  function tick(ts){


    if(!holdCB)return;


    if(holding){holdVal+=16;if(holdVal>=need){finishHold(true);return;}}


    else{holdVal=Math.max(0,holdVal-24);}


    $('#hold-fill').style.width=Math.min(100,(holdVal/need)*100)+'%';


    holdRaf=requestAnimationFrame(tick);


  }


  cancelAnimationFrame(holdRaf);holdRaf=requestAnimationFrame(tick);


}


function finishHold(ok){


  cancelAnimationFrame(holdRaf);


  $('#hold-ov').classList.add('hide');


  const cb=holdCB;holdCB=null;holding=false;


  if(ok){SFX.ok();cb&&cb(true);}else{cb&&cb(false);}


}


const holdOv=$('#hold-ov');


holdOv.addEventListener('pointerdown',e=>{e.preventDefault();holding=true;});


holdOv.addEventListener('pointerup',()=>{holding=false;});


holdOv.addEventListener('pointerleave',()=>{holding=false;});


holdOv.addEventListener('pointercancel',()=>{holding=false;});





/* ========== KITCHEN ========== */


let step=0,held=null,kitchenMistakes=0,perfectCuts=0;


const NEXT_HINT={0:'pot',1:'board',2:'pot',3:'board',4:'pot',5:'pan',7:'dish'};


const STEP_TIP={


  0:'Arraste o ARROZ para a PANELA',


  1:'FRANGO na TÁBUA — depois acerte o corte',


  2:'Frango cortado → PANELA',


  3:'LEGUMES na TÁBUA — acerte o corte',


  4:'Legumes cortados → PANELA',


  5:'OVO na FRIGIDEIRA — segure para fritar',


  6:'Misture na tigela...',


  7:'Segure no POTE DO LUCK para servir',


};


function setKitchenTip(s){


  const el=$('#tip-kitchen');if(!el)return;el.textContent=STEP_TIP[s]||'';el.classList.remove('fade');


  // recipe checklist


  $$('#recipe li').forEach(li=>{


    const r=+li.dataset.r;


    li.classList.remove('done','cur');


    if(r<s) li.classList.add('done');


    else if(r===s) li.classList.add('cur');


  });


  // luck bubble


  const bub=$('#luck-bubble'), bt=$('#bubble-txt');


  if(bub&&bt&&s<8){ bt.textContent=BUBBLE[s]||'?'; bub.classList.remove('hide'); }


  else if(bub) bub.classList.add('hide');


}


let kitClockTimer=null, kitNudgeTimer=null;


function startKitchen(){


  step=0;held=null;kitchenMistakes=0;perfectCuts=0;


  $('#meter').style.width='0%';


  $$('.chip').forEach(c=>c.classList.remove('used'));


  $$('.drop').forEach(d=>d.innerHTML='');


  $$('.box').forEach(b=>b.classList.remove('hint','help-hl'));


  $('#timing').classList.add('hide');$('#hold-ov').classList.add('hide');$('#dish-zoom').classList.add('hide');


  $('#steam').classList.add('hide');


  const dog=$('#dog');if(dog){dog.classList.remove('happy');dog.src=SPR.luck;}


  $('#mood').textContent='...';setKitchenTip(0);


  // wall clock


  clearInterval(kitClockTimer);


  let mins=12*60;


  const clk=$('#kit-clock');


  kitClockTimer=setInterval(()=>{


    mins++; const h=Math.floor(mins/60)%24, m=mins%60;


    if(clk) clk.textContent=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');


  },1000);


  resetKitNudge();


}


function resetKitNudge(){


  clearTimeout(kitNudgeTimer);


  kitNudgeTimer=setTimeout(()=>{


    const bub=$('#luck-bubble');


    if(bub && step<8){ bub.classList.remove('hide'); bub.style.animation='pulse .4s steps(2) 3'; }


  },8000);


}


function spawnSeasoning(){


  const pot=zone('pot'); if(!pot) return;


  const r=pot.getBoundingClientRect(), g=$('#game').getBoundingClientRect();


  const el=document.createElement('div'); el.className='season-fx';


  el.style.left=(r.left-g.left+r.width/2)+'px';


  el.style.top=(r.top-g.top)+'px';


  $('#fx')?.appendChild(el);


  setTimeout(()=>el.remove(),600);


}


$('#btn-help')?.addEventListener('click',()=>{


  SFX.click();


  const key=NEXT_HINT[step];


  if(!key) return;


  const box=$(`.box[data-zone="${key}"]`)||zone(key)?.closest('.box');


  if(box){ box.classList.add('help-hl'); setTimeout(()=>box.classList.remove('help-hl'),1000); }


});


function progressKitchen(){$('#meter').style.width=Math.min((step/8)*100,100)+'%';}


function zone(name){return $(`.drop[data-d="${name}"]`);}


function makeBit(sprKey,id,draggable){


  const bit=document.createElement('div');bit.className='bit';bit.dataset.id=id;


  const img=document.createElement('img');img.src=SPR[sprKey];img.alt='';bit.appendChild(img);


  if(draggable){


    bit.draggable=true;


    bit.addEventListener('dragstart',e=>{held=bit;e.dataTransfer.setData('text/plain',id);});


    bit.addEventListener('dragend',()=>{held=null;});


    bit.addEventListener('touchstart',e=>{held=bit;e.stopPropagation();},{passive:true});


  }


  return bit;


}


function put(z,sprKey,id,draggable){


  const bit=makeBit(sprKey,id,draggable);z.appendChild(bit);


  const r=z.getBoundingClientRect(),g=$('#game').getBoundingClientRect();


  burst(r.left+r.width/2-g.left,r.top+r.height/2-g.top);SFX.ok();


  const mood=$('#mood');if(mood){mood.textContent=['Yum','!','Ok','♥'][step%4];setTimeout(()=>{if(step<8)mood.textContent='...';},600);}


  return bit;


}


function clear(name){const z=zone(name);if(z)z.innerHTML='';}


function flashWrong(z){


  z.style.outline='3px solid #ff5e5b';SFX.bad();kitchenMistakes++;


  setTimeout(()=>{z.style.outline='';},200);


  const key=NEXT_HINT[step];if(key){const box=zone(key)?.closest('.box');if(box){box.classList.add('hint');setTimeout(()=>box.classList.remove('hint'),1800);}}


}


$$('.chip').forEach(c=>{


  c.addEventListener('dragstart',e=>{if(c.classList.contains('used')){e.preventDefault();return;}held=c;c.classList.add('drag');e.dataTransfer.setData('text/plain',c.dataset.id);});


  c.addEventListener('dragend',()=>{c.classList.remove('drag');held=null;});


  c.addEventListener('touchstart',()=>{if(!c.classList.contains('used')){held=c;c.classList.add('drag');}},{passive:true});


});


$$('.drop').forEach(z=>{


  z.addEventListener('dragover',e=>{e.preventDefault();z.classList.add('over');});


  z.addEventListener('dragleave',()=>z.classList.remove('over'));


  z.addEventListener('drop',e=>{e.preventDefault();z.classList.remove('over');if(held)handleDrop(held,z);});


});


document.addEventListener('touchend',e=>{


  if(!held)return;


  const t=e.changedTouches[0];const target=document.elementFromPoint(t.clientX,t.clientY);


  const z=target?.closest('.drop');const el=held;


  if(el.classList)el.classList.remove('drag');held=null;if(z)handleDrop(el,z);


});





function handleDrop(el,z){


  const id=el.dataset.id,where=z.dataset.d,isChip=el.classList.contains('chip');


  if(step===0&&id==='rice'&&where==='pot'){put(z,'riceOk','rice_ok',false);if(isChip)el.classList.add('used');advanceKitchen();return;}


  if(step===1&&id==='chicken'&&where==='board'){


    clear('board');const bit=put(z,'chicken','chicken_raw',false);if(isChip)el.classList.add('used');


    openTiming('CORTE O FRANGO!',ok=>{


      bit.classList.add('cutting');


      setTimeout(()=>{clear('board');put(zone('board'),'chickenCut','chicken_cut',true);if(ok)perfectCuts++;advanceKitchen();},400);


    });


    return;


  }


  if(step===2&&id==='chicken_cut'&&where==='pot'){clear('board');put(z,'chickenCut','chicken_ok',false);if(!isChip)el.remove();advanceKitchen();return;}


  if(step===3&&id==='veg'&&where==='board'){


    clear('board');const bit=put(z,'veg','veg_raw',false);if(isChip)el.classList.add('used');


    openTiming('CORTE OS LEGUMES!',ok=>{


      bit.classList.add('cutting');


      setTimeout(()=>{clear('board');put(zone('board'),'vegCut','veg_cut',true);if(ok)perfectCuts++;advanceKitchen();},400);


    });


    return;


  }


  if(step===4&&id==='veg_cut'&&where==='pot'){clear('board');put(z,'vegCut','veg_ok',false);if(!isChip)el.remove();advanceKitchen();return;}


  if(step===5&&id==='egg'&&where==='pan'){


    if(isChip)el.classList.add('used');


    openHold('FRITAR OVO','Segure até dourar',800,()=>{


      put(zone('pan'),'eggFried','egg_ok',false);


      advanceKitchen();


      setTimeout(()=>openHold('MEXER','Segure para misturar',700,()=>{autoMix();}),300);


    });


    return;


  }


  if(step===7&&id==='mix'&&where==='dish'){


    openHold('SERVIR','Segure para assentar no pote',600,()=>{


      clear('bowl');put(zone('dish'),'dish','final',false);if(!isChip)el.remove();


      advanceKitchen();


    });


    return;


  }


  flashWrong(z);


}


function advanceKitchen(){


  if(step>=8)return;


  step++;progressKitchen();setKitchenTip(step);held=null;


  resetKitNudge();


  // steam + seasoning capsule on pot steps


  if([1,3,5].includes(step)){


    const st=$('#steam'); if(st){ st.classList.remove('hide'); setTimeout(()=>st.classList.add('hide'),1200);}


    spawnSeasoning();


  }


  if(step>=8){


    clearInterval(kitClockTimer); clearTimeout(kitNudgeTimer);


    const dog=$('#dog');if(dog){dog.classList.add('happy');dog.src=SPR.luckHappy;}


    $('#mood').textContent='YAY!';


    const st=kitchenMistakes===0&&perfectCuts>=2?3:kitchenMistakes<=2?2:1;


    // dish zoom


    const z=$('#dish-zoom'), zd=$('#zoom-dish');


    if(z&&zd){


      zd.innerHTML = `<img src="${SPR.dish}" style="width:100%;height:100%;image-rendering:pixelated">`;


      z.classList.remove('hide');


      setTimeout(()=>{


        z.classList.add('hide');


        if(st>=3 && !G.stickers.find(x=>x.id===99)){


          G.stickers.push({id:99,name:'PRATO',spr:'dish',count:1}); save();


        }


        finishPhase(1,st,[


          {ok:true,text:'Completou a comida do Luck'},


          {ok:perfectCuts>=2,text:'Cortes no tempo certo'},


          {ok:kitchenMistakes===0,text:'Sem erros (★★★)'},


        ]);


      },900);


    } else {


      if(st>=3 && !G.stickers.find(x=>x.id===99)){


        G.stickers.push({id:99,name:'PRATO',spr:'dish',count:1}); save();


      }


      finishPhase(1,st,[


        {ok:true,text:'Completou a comida do Luck'},


        {ok:perfectCuts>=2,text:'Cortes no tempo certo'},


        {ok:kitchenMistakes===0,text:'Sem erros (★★★)'},


      ]);


    }


  }


}


function autoMix(){clear('pot');clear('pan');const bowl=zone('bowl');if(!bowl)return;bowl.innerHTML='';put(bowl,'mix','mix',true);step=7;progressKitchen();setKitchenTip(7);}





/* ========== ROAD ========== */


const Road={running:false,raf:0,canvas:null,ctx:null,w:0,h:0,laneX:[],playerLane:1,playerY:0,cars:[],passed:0,dist:0,distGoal:100,scroll:0,spawnTimer:0,crash:false,won:false,greyClose:0,lastOncoming:true,leftClear:false,specialSpawned:false,drift:0,radioShown:{},boost:0};


function startRoad(){


  stopRoad();


  Object.assign(Road,{cars:[],passed:0,dist:0,scroll:0,spawnTimer:30,crash:false,won:false,playerLane:1,greyClose:0,lastOncoming:true,leftClear:false,specialSpawned:false,drift:0,radioShown:{},boost:0,_startedSpawn:false});


  const dh=$('#dist-hud');if(dh)dh.textContent='0';


  const ph=$('#pass-hud');if(ph)ph.textContent='0↑';


  const gh=$('#grey-hud');if(gh){gh.textContent='C 0/3';gh.classList.remove('hot');}


  $('#road-guide').classList.add('hide');$('#road-radio').classList.add('hide');


  $('#rear-warn')?.classList.add('hide');


  Road.lights=0; Road.sky=0; Road.tunnel=0; Road.runOvertakes=0;


  Road._firstPassTip=false; Road._nudgePass=false;


  const msg=$('#road-msg');msg.classList.add('hide');msg.textContent='';msg.onclick=null;


  $('#road-flash').classList.add('hide');showTip('tip-road',4000);


  const canvas=$('#road-canvas');Road.canvas=canvas;Road.ctx=canvas.getContext('2d');


  const rect=canvas.parentElement.getBoundingClientRect();


  const dpr=Math.min(devicePixelRatio||1,2);


  const cssW=rect.width||360,cssH=Math.max(220,(rect.height||480)-60);


  canvas.width=cssW*dpr;canvas.height=cssH*dpr;canvas.style.width=cssW+'px';canvas.style.height=cssH+'px';


  Road.ctx.setTransform(dpr,0,0,dpr,0,0);Road.w=cssW;Road.h=cssH;


  const roadW=cssW*0.72,left=(cssW-roadW)/2,lw=roadW/2;


  Road.laneX=[0,1].map(i=>left+lw*i+lw/2);Road.playerY=cssH-70;Road.running=true;loopRoad();


}


function stopRoad(){Road.running=false;if(Road.raf)cancelAnimationFrame(Road.raf);}


function movePlayer(dir){


  if(!Road.running||Road.crash||Road.won)return;


  Road.playerLane=Math.max(0,Math.min(1,Road.playerLane+dir));


  Road.drift=8;SFX.click();


}


function hornBoost(){


  if(!Road.running||Road.crash||Road.won)return;


  if(Road.boost>0)return;


  Road.boost=40;Road.dist=Math.min(100,Road.dist+3);


  const dh=$('#dist-hud');if(dh)dh.textContent=String(Math.floor(Road.dist));


  SFX.horn();


  const flash=$('#road-flash');flash.textContent='♪ +3%';flash.classList.remove('hide');


  clearTimeout(flash._t);flash._t=setTimeout(()=>flash.classList.add('hide'),400);


}


$('#btn-left').onclick=()=>movePlayer(-1);


$('#btn-right').onclick=()=>movePlayer(1);


$('#btn-horn').onclick=()=>hornBoost();


$('#btn-light')?.addEventListener('click',()=>{


  if(!Road.running||Road.crash||Road.won) return;


  Road.lights=50; SFX.click();


});





let lastTap=0;


document.addEventListener('keydown',e=>{


  if($('#road').classList.contains('active')){


    if(e.key==='ArrowLeft'||e.key==='a')movePlayer(-1);


    if(e.key==='ArrowRight'||e.key==='d')movePlayer(1);


    if(e.key===' '){e.preventDefault();hornBoost();}


  }


  if($('#war').classList.contains('active')){


    if(e.key===' '||e.key==='Enter'){e.preventDefault();}


    if(e.key==='Shift'||e.key==='s'){e.preventDefault();warDefend();}


  }


  if($('#party').classList.contains('active')){


    if(e.key==='ArrowLeft'||e.key==='a')Party.keys.left=true;


    if(e.key==='ArrowRight'||e.key==='d')Party.keys.right=true;


    if(e.key===' '||e.key==='Enter'){e.preventDefault();tryBite();}


  }


});


document.addEventListener('keyup',e=>{


  if(e.key==='ArrowLeft'||e.key==='a')Party.keys.left=false;


  if(e.key==='ArrowRight'||e.key==='d')Party.keys.right=false;


});


let touchX0=0;


document.addEventListener('touchstart',e=>{


  if($('#road').classList.contains('active')){


    touchX0=e.changedTouches[0].clientX;


    const now=Date.now();if(now-lastTap<280)hornBoost();lastTap=now;


  }


},{passive:true});


document.addEventListener('touchend',e=>{


  if(!$('#road').classList.contains('active')||held)return;


  const dx=e.changedTouches[0].clientX-touchX0;


  if(Math.abs(dx)>40)movePlayer(dx<0?-1:1);


},{passive:true});





function spawnCar(){


  // Só spawna se a pista estiver livre (nenhum carro ainda na tela útil)


  if (Road.cars.some(c => c.y < Road.h + 20)) return;





  // Sequência inteligente:


  // azul (ultrapassar) -> depois cinza (risco) -> azul -> cinza...


  // Cinza só depois que o azul já foi ultrapassado e o jogador está na direita


  const wantGrey = !!Road.nextIsGrey;





  if (wantGrey) {


    // não spawna cinza se o jogador ainda está na esquerda (ultrapassando)


    if (Road.playerLane === 0) return;


    Road.cars.push({ lane: 0, y: -100, oncoming: true, passed: false, w: 30, h: 50, special: false });


    Road.nextIsGrey = false;


    Road.spawnTimer = -50; // respiro após cinza


  } else {


    // azul na faixa da direita


    let special = false;


    if (Road.dist >= 40 && !Road.specialSpawned) {


      special = true;


      Road.specialSpawned = true;


    }


    Road.cars.push({ lane: 1, y: -100, oncoming: false, passed: false, w: 30, h: 50, special });


    // depois deste azul, o próximo será cinza (quando o azul for ultrapassado)


    Road._pendingGrey = true;


    Road.spawnTimer = -30;


  }


}


function loopRoad(){if(!Road.running)return;Road.raf=requestAnimationFrame(loopRoad);updateRoad();drawRoad();}


function updateRoad(){


  if(Road.crash||Road.won)return;


  const speed=2.1;


  Road.scroll+=speed;


  Road.spawnTimer++;


  // spawna só com intervalo e pista livre


  if(Road.spawnTimer>55){ Road.spawnTimer=0; spawnCar(); }


  if(Road.drift>0)Road.drift--;


  if(Road.boost>0)Road.boost--;


  if(Road.lights>0)Road.lights--;


  if(Road.tunnel>0)Road.tunnel--;





  // caminho LONGO: sozinho sobe bem devagar (~0→100 em ~50s); precisa ultrapassar ~3 azuis


  Road.dist += Road.boost>0 ? 0.05 : 0.022;


  const dh=$('#dist-hud');


  if(dh) dh.textContent=String(Math.min(100, Math.floor(Road.dist)));





  [25,50,75].forEach(m=>{


    if(Road.dist>=m && !Road.radioShown[m]){


      Road.radioShown[m]=true;


      const r=$('#road-radio');


      r.textContent=RADIO[m]+(m===50?' ⚑':'');


      r.classList.remove('hide');


      setTimeout(()=>r.classList.add('hide'),2200);


      if(m===50){ Road.dist=Math.min(100,Road.dist+3); SFX.ok(); Road.tunnel=120; }


    }


  });


  // se já andou bastante mas quase não ultrapassou


  if(!Road._nudgePass && Road.dist>=55 && Road.passed<2){


    Road._nudgePass=true;


    const tip=$('#tip-road');


    if(tip){ tip.textContent='Ultrapasse os azuis para ir mais rápido'; tip.classList.remove('fade');


      clearTimeout(tip._t); tip._t=setTimeout(()=>tip.classList.add('fade'),3000); }


  }


  if(Road.dist>=100){


    Road.won=true;


    const r=$('#road-radio');


    if(r){ r.textContent='Portão abrindo...'; r.classList.remove('hide'); }


    setTimeout(()=>{ if(r) r.textContent='Chegamos em casa'; },400);


    setTimeout(()=>{ stopRoad(); playCutscene(); },900);


    return;


  }





  const py=Road.playerY, ph=48;





  // GARANTIA: nunca manter cinza e azul na mesma "janela" de ultrapassagem


  let aheadBlue=null;


  for(const c of Road.cars){


    if(!c.oncoming && !c.passed && c.y < py - 8){


      if(!aheadBlue || c.y > aheadBlue.y) aheadBlue=c;


    }


  }


  if(aheadBlue){


    // remove qualquer cinza enquanto houver azul à frente (brecha garantida)


    Road.cars = Road.cars.filter(c => !c.oncoming);


  }





  Road.leftClear = !Road.cars.some(c => c.oncoming);


  const guide=$('#road-guide');


  if(aheadBlue && Road.leftClear) guide.classList.remove('hide');


  else guide.classList.add('hide');


  const rw=$('#rear-warn'); if(rw) rw.classList.add('hide');


  // sky mood by distance


  if(Road.dist>=75) Road.sky=2;


  else if(Road.dist>=40) Road.sky=1;


  else Road.sky=0;





  for(const c of Road.cars){


    let rel;


    if(c.oncoming) rel = speed + 0.6;


    else if(c.special) rel = speed - 1.4;


    else rel = speed - 0.95;


    c.y += rel;





    // cinza passou perto (jogador na direita) → conta estrela


    if(c.oncoming && Math.abs(c.y-py)<90 && c.y < py){


      const rw=$('#rear-warn'); if(rw) rw.classList.remove('hide');


    }


    if(c.oncoming && Road.playerLane===1 && Math.abs(c.y-py)<55 && !c._closeCounted){


      c._closeCounted=true;


      Road.greyClose++;


      const gh=$('#grey-hud');


      if(gh){


        const n=Math.min(3,Road.greyClose);


        gh.textContent='C '+n+'/3';


        if(n>=3) gh.classList.add('hot');


      }


    }





    // azul ultrapassado


    if(!c.oncoming && !c.passed && c.y > py + ph/2){


      c.passed=true;


      Road.passed++;


      Road.dist=Math.min(100, Road.dist+7);


      if(dh) dh.textContent=String(Math.min(100, Math.floor(Road.dist)));


      const pph=$('#pass-hud'); if(pph) pph.textContent=Road.passed+'↑';


      Road.runOvertakes++;


      if(Road.runOvertakes>(G.bestOvertakes||0)){ G.bestOvertakes=Road.runOvertakes; save(); }


      SFX.pass();


      const flash=$('#road-flash');


      flash.textContent='+7%';


      flash.classList.remove('hide');


      clearTimeout(flash._t);


      flash._t=setTimeout(()=>flash.classList.add('hide'),500);


      if(!Road._firstPassTip){


        Road._firstPassTip=true;


        const tip=$('#tip-road');


        if(tip){ tip.textContent='Isso acelera a viagem!'; tip.classList.remove('fade');


          clearTimeout(tip._t); tip._t=setTimeout(()=>tip.classList.add('fade'),2500); }


      }


      // libera próximo spawn: cinza (se estava pendente)


      if(Road._pendingGrey){


        Road._pendingGrey=false;


        Road.nextIsGrey=true;


        Road.spawnTimer=20; // cinza vem logo após o azul ser passado, com pista livre


      }


    }





    // cinza saiu da tela por baixo → garante que próximo seja azul


    if(c.oncoming && c.y > Road.h + 40){


      Road.nextIsGrey=false;


    }





    if(c.lane===Road.playerLane && Math.abs(c.y-py)<(ph+c.h)*0.36){


      Road.crash=true;


      SFX.bad();


      showMsg('#road-msg','COLISÃO!\nToca para tentar de novo',startRoad);


      return;


    }


  }


  Road.cars=Road.cars.filter(c=>c.y<Road.h+80);


}


function showMsg(sel,text,restart){const el=$(sel);el.textContent=text;el.classList.remove('hide');el.onclick=()=>{el.classList.add('hide');el.onclick=null;restart();};}


function drawCar(ctx,x,y,w,h,type){


  const isP=type==='player', isO=type==='opp';


  const body=isP?'#d04068':isO?'#6a6a72':'#2a78b8';


  const bodyL=isP?'#f07098':isO?'#9a9aa4':'#4a98d8';


  const bodyD=isP?'#a02848':isO?'#4a4a52':'#1a5080';


  const bx=x-w/2+2, by=y-h/2, bw=w-4, bh=h;


  // outline


  ctx.fillStyle='#0a0a10';


  ctx.fillRect(bx-1,by-1,bw+2,bh+2);


  // shadow side


  ctx.fillStyle=bodyD;


  ctx.fillRect(bx,by,bw,bh);


  // main body


  ctx.fillStyle=body;


  ctx.fillRect(bx,by,bw-2,bh-3);


  // highlight top


  ctx.fillStyle=bodyL;


  ctx.fillRect(bx+1,by+1,bw-4,3);


  // glass


  ctx.fillStyle='#3a6088';


  if(isO) ctx.fillRect(bx+2,y+2,bw-4,8);


  else ctx.fillRect(bx+2,by+5,bw-4,8);


  ctx.fillStyle='#a0c8e8';


  if(isO) ctx.fillRect(bx+3,y+3,bw-8,2);


  else ctx.fillRect(bx+3,by+6,bw-8,2);


  // lights (blue blinks faintly)


  const blink = !isO && !isP && (Math.floor(Date.now()/200)%2===0);


  ctx.fillStyle = blink ? '#fff6a0' : '#ffe66d';


  if(isO){ ctx.fillRect(bx,y+h/2-5,6,3); ctx.fillRect(bx+bw-6,y+h/2-5,6,3); }


  else { ctx.fillRect(bx,by+1,6,3); ctx.fillRect(bx+bw-6,by+1,6,3); }


  // wheel dots 2-frame for same-dir


  if(!isO){


    const wf = Math.floor(Date.now()/120)%2;


    ctx.fillStyle='#1a1a22';


    ctx.fillRect(bx+2, by+bh-4, 4, 3);


    ctx.fillRect(bx+bw-6, by+bh-4, 4, 3);


    ctx.fillStyle='#3a3a44';


    ctx.fillRect(bx+2+wf, by+bh-3, 2, 1);


    ctx.fillRect(bx+bw-6+wf, by+bh-3, 2, 1);


  }


  // player L&L sticker + roof glow


  if(isP){


    ctx.fillStyle='#ffe0f0';


    ctx.fillRect(bx+1,by,bw-4,2);


    ctx.fillStyle='#f5ead0';


    ctx.fillRect(x-5,y+1,10,6);


    ctx.fillStyle='#0a0a10';


    ctx.fillRect(x-5,y+1,10,1);


    ctx.fillStyle='#ff6b9d';


    try{ ctx.font='6px monospace'; ctx.fillText('L&L', x-5, y+6); }catch(_){}


  }


}


function drawRoad(){


  const ctx=Road.ctx,w=Road.w,h=Road.h;if(!ctx)return;


  // sky playlist mood / tunnel


  const skies=['#1a3a4a','#2a2848','#12102a'];


  ctx.fillStyle = Road.tunnel>0 ? '#0a0a12' : skies[Road.sky||0];


  ctx.fillRect(0,0,w,h);


  // roadside billboard L&L


  ctx.fillStyle='#3a3428'; ctx.fillRect(4, h*0.3, 28, 40);


  ctx.fillStyle='#f5ead0'; ctx.fillRect(6, h*0.32, 24, 20);


  ctx.fillStyle='#ff6b9d'; ctx.font='8px monospace';


  try{ ctx.fillText('L&L', 8, h*0.32+14); }catch(_){}


  ctx.fillStyle='#1a1220'; try{ ctx.fillText('2a', 10, h*0.32+22); }catch(_){}


  // trees / poles scrolling


  for(let i=0;i<4;i++){


    const ty=((Road.scroll*0.8)+i*110)%h;


    // left tree


    ctx.fillStyle='#0a0a10'; ctx.fillRect(w*0.06-1, ty-1, 6, 22);


    ctx.fillStyle='#2a4a28'; ctx.fillRect(w*0.06, ty, 4, 20);


    ctx.fillStyle='#3a6a38'; ctx.fillRect(w*0.06-4, ty-10, 12, 10);


    ctx.fillStyle='#5a8a50'; ctx.fillRect(w*0.06-3, ty-9, 10, 4);


    // right pole


    ctx.fillStyle='#0a0a10'; ctx.fillRect(w*0.92-1, ty-1, 4, 28);


    ctx.fillStyle='#6a6a70'; ctx.fillRect(w*0.92, ty, 2, 26);


    ctx.fillStyle='#ffe66d'; ctx.fillRect(w*0.92-2, ty, 6, 3);


  }


  const roadW=w*0.72,left=(w-roadW)/2,mid=left+roadW/2;


  ctx.fillStyle='#2a2a32';ctx.fillRect(left,0,roadW,h);


  if(Road.leftClear){ctx.fillStyle='rgba(93,211,158,0.12)';ctx.fillRect(left,0,roadW/2,h);}


  // curve marks on asphalt


  ctx.fillStyle='#3a3a44';


  for(let i=0;i<6;i++){


    const cy=((Road.scroll*0.5)+i*70)%h;


    ctx.fillRect(mid-18, cy, 12, 3);


    ctx.fillRect(mid+6, cy+20, 12, 3);


  }


  ctx.fillStyle='#e8e8e8';ctx.fillRect(mid-3,0,2,h);ctx.fillRect(mid+1,0,2,h);


  ctx.fillStyle='#f0c030';ctx.fillRect(left-2,0,3,h);ctx.fillRect(left+roadW-1,0,3,h);


  if(Road.tunnel>0){


    ctx.fillStyle='rgba(0,0,0,0.45)'; ctx.fillRect(0,0,w,h);


    ctx.fillStyle='#1a1a22'; ctx.fillRect(0,0,left,h); ctx.fillRect(left+roadW,0,w-(left+roadW),h);


  }


  for(const c of Road.cars){


    if(c.special || (Road.lights>0 && !c.oncoming)){


      ctx.fillStyle=c.special?'#ffd700':'#ffe080';


      ctx.fillRect(Road.laneX[c.lane]-17,c.y-28,34,56);


    }


    drawCar(ctx,Road.laneX[c.lane],c.y,c.w,c.h,c.oncoming?'opp':'same');


  }


  ctx.globalAlpha=Road.crash?0.6:1;


  const px=Road.laneX[Road.playerLane]+(Road.drift?(Road.playerLane===0?-3:3):0);


  drawCar(ctx,px,Road.playerY,28,48,'player');


  ctx.globalAlpha=1;


}





function playCutscene(){


  view('cutscene');


  const canvas=$('#cut-canvas'),ctx=canvas.getContext('2d');


  const size=96,scale=3;canvas.width=size*scale;canvas.height=size*scale;ctx.imageSmoothingEnabled=false;


  const textEl=$('#cut-text'),btn=$('#btn-cut-next');btn.classList.add('hide');textEl.textContent='';


  function pr(t,x,y,w,h,c){t.fillStyle=c;t.fillRect(x,y,w,h);}


  function drawHand(t,x,y,mirror){


    const sk='#f0c8a8',skL='#f8dcc0',skD='#d4a888';


    const px=(dx,dy,w,h,c)=>{const ox=mirror?x-dx-w:x+dx;pr(t,ox,y+dy,w,h,c);};


    px(0,0,14,12,sk);px(1,1,12,10,skL);px(0,-6,4,8,sk);px(5,-28,7,30,sk);px(5,-28,7,5,skL);px(6,-26,5,22,skL);px(11,-6,4,8,sk);px(11,-6,4,3,skD);


  }


  function drawWoman(finger){


    const tmp=document.createElement('canvas');tmp.width=size;tmp.height=size;const t=tmp.getContext('2d');


    const skin='#f0c8a8',hair='#111',shirt='#1a1430',eye='#1a1210',lip='#b03848';


    pr(t,0,0,96,96,'#0e0c14');pr(t,8,8,80,80,'#243040');pr(t,12,12,72,72,'#4a6a8a');pr(t,14,14,68,56,'#5a7a9a');


    pr(t,26,64,44,24,shirt);pr(t,40,54,16,10,skin);pr(t,28,16,40,40,hair);pr(t,22,28,12,32,hair);pr(t,62,28,12,32,hair);


    pr(t,34,24,28,28,skin);pr(t,34,18,28,8,hair);pr(t,38,30,7,5,eye);pr(t,52,30,7,5,eye);pr(t,39,30,3,2,'#fff');pr(t,53,30,3,2,'#fff');pr(t,40,44,16,3,lip);


    if(finger){pr(t,12,48,10,20,skin);pr(t,74,48,10,20,skin);drawHand(t,8,36,false);drawHand(t,74,36,true);}


    else{pr(t,18,70,10,16,skin);pr(t,68,70,10,16,skin);}


    pr(t,8,8,80,5,'#151a24');pr(t,8,83,80,5,'#151a24');pr(t,8,8,5,80,'#151a24');pr(t,83,8,5,80,'#151a24');


    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.imageSmoothingEnabled=false;ctx.drawImage(tmp,0,0,canvas.width,canvas.height);


  }


  // photo frame moment


  textEl.textContent='Chegamos! 📷';


  drawWoman(false);


  setTimeout(()=>{drawWoman(false);textEl.textContent='O carro ao lado se aproxima...';},900);


  setTimeout(()=>{drawWoman(false);textEl.textContent='Ela olha pela janela.';},2000);


  setTimeout(()=>{drawWoman(true);textEl.textContent='As duas mãos no vidro.';btn.classList.remove('hide');},3100);


  btn.onclick=()=>{


    btn.classList.add('hide');


    const st=Road.greyClose>=3?3:Road.passed>=3?2:1;


    finishPhase(2,st,[


      {ok:true,text:'Chegou ao destino'},


      {ok:Road.passed>=3,text:'Ultrapassou pelo menos 3 carros'},


      {ok:Road.greyClose>=3,text:'Passou perto de 3 cinzas (★★★)'},


    ]);


  };


}





/* ========== WAR ========== */


const War={running:false,raf:0,canvas:null,ctx:null,w:0,h:0,player:{x:50,y:0,w:28,h:44,attacking:0,cooldown:0,defending:0,defendCd:0,charge:0,charging:false},enemies:[],kills:0,hp:3,maxHp:3,bannerHp:3,spawnTimer:0,ground:0,shake:0,won:false,lost:false,hitsTaken:0,blocks:0,spawnPause:0,wave:1,waveKills:0,slowMo:0};


function startWar(){


  stopWar();


  Object.assign(War,{kills:0,hp:3,bannerHp:3,enemies:[],spawnTimer:20,won:false,lost:false,hitsTaken:0,blocks:0,spawnPause:0,wave:1,waveKills:0,slowMo:0});


  War._tipDefend=false;


  Object.assign(War.player,{attacking:0,cooldown:0,defending:0,defendCd:0,charge:0,charging:false});


  $('#kills').textContent='0';


  const wn=$('#wave-name');if(wn)wn.textContent=WAVE_NAMES[1];


  const bh=$('#block-hud');if(bh)bh.textContent='0';


  $('#hp-fill').style.width='100%';$('#banner-fill')?.style.setProperty('--b','100%');


  War.pose=0; War.arrows=[];


  const dbtn=$('#btn-defend');


  if(dbtn){ dbtn.classList.remove('active','cd'); dbtn.textContent='DEFENDER'; }


  $('#charge-wrap').classList.add('hide');


  const msg=$('#war-msg');msg.classList.add('hide');msg.textContent='';msg.onclick=null;


  showTip('tip-war',4000);showWaveBanner(1);


  const canvas=$('#war-canvas');War.canvas=canvas;War.ctx=canvas.getContext('2d');


  const rect=canvas.parentElement.getBoundingClientRect();


  const dpr=Math.min(devicePixelRatio||1,2);


  const cssW=rect.width||360,cssH=Math.max(200,(rect.height||420)-90);


  canvas.width=cssW*dpr;canvas.height=cssH*dpr;canvas.style.width=cssW+'px';canvas.style.height=cssH+'px';


  War.ctx.setTransform(dpr,0,0,dpr,0,0);War.w=cssW;War.h=cssH;War.ground=cssH-36;


  War.player.y=War.ground-War.player.h;War.player.x=48;War.running=true;loopWar();


}


function showWaveBanner(n){


  const el=$('#war-banner');


  const name=WAVE_NAMES[n]||('Onda '+n);


  el.textContent=name.toUpperCase();


  el.classList.remove('hide');


  clearTimeout(el._t);el._t=setTimeout(()=>el.classList.add('hide'),900);


  const wn=$('#wave-name'); if(wn) wn.textContent=name;


  const bh=$('#block-hud'); if(bh) bh.textContent=String(War.blocks||0);


  const ah=$('#archer-hud');


  if(ah){ ah.textContent='Arqueiro: 1'; ah.classList.remove('hide'); setTimeout(()=>ah.classList.add('hide'),1500); }


}


function stopWar(){War.running=false;if(War.raf)cancelAnimationFrame(War.raf);}


function warDefend(){


  if(!War.running||War.won||War.lost)return;


  if(War.player.defending>0||War.player.attacking>0||War.player.defendCd>0)return;


  War.player.defending=22;War.player.defendCd=32;


  const btn=$('#btn-defend');btn.classList.add('active','cd');SFX.click();


  setTimeout(()=>btn.classList.remove('active'),400);


}


function updateDefendBtn(){


  const btn=$('#btn-defend'); if(!btn) return;


  if(War.player.defendCd>0 || War.player.defending>0){


    btn.classList.add('cd');


    if(War.player.defendCd>0) btn.textContent='CD';


    else btn.textContent='DEFENDER';


  } else {


    btn.classList.remove('cd');


    btn.textContent='DEFENDER';


  }


}





// Charge attack via hold


const atkBtn=$('#btn-attack');


atkBtn.addEventListener('pointerdown',e=>{


  e.preventDefault();


  if(!War.running||War.won||War.lost||War.player.attacking>0||War.player.cooldown>0||War.player.defending>0)return;


  War.player.charging=true;War.player.charge=0;


  $('#charge-wrap').classList.remove('hide');


});


function releaseCharge(){


  if(!War.player.charging)return;


  War.player.charging=false;


  const strong=War.player.charge>=60;


  War.player.attacking=strong?18:14;


  War.player.cooldown=strong?14:10;


  War.player._strong=strong;


  War.player.charge=0;


  $('#charge-wrap').classList.add('hide');


  SFX.hit();


}


atkBtn.addEventListener('pointerup',releaseCharge);


atkBtn.addEventListener('pointerleave',releaseCharge);


atkBtn.addEventListener('pointercancel',releaseCharge);


// toque simples também ataca (sem carga) se soltar rápido


atkBtn.addEventListener('click',()=>{


  if(!War.running||War.won||War.lost) return;


  if(War.player.attacking>0||War.player.cooldown>0||War.player.defending>0) return;


  if(War.player.charging) return; // releaseCharge cuida


  War.player.attacking=14; War.player.cooldown=10; War.player._strong=false; SFX.hit();


});


$('#btn-defend').onclick=()=>warDefend();





function spawnViking(){


  if(War.enemies.length>=3||War.spawnPause>0)return;


  let tank=false,speed;


  if(War.wave===1){tank=false;speed=0.85+Math.random()*0.35;}


  else if(War.wave===2){tank=Math.random()<0.55;speed=tank?0.48:0.7+Math.random()*0.25;}


  else{tank=Math.random()<0.4;speed=tank?0.55:0.95+Math.random()*0.4;}


  War.enemies.push({x:War.w+20,y:War.ground-44,w:26,h:44,hp:tank?2:1,maxHp:tank?2:1,speed,hit:0,tank,dead:0,telegraph:false});


}


function loopWar(){if(!War.running)return;War.raf=requestAnimationFrame(loopWar);updateWar();drawWar();}


function updateWar(){


  if(War.won||War.lost)return;


  if(War.slowMo>0){War.slowMo--;}


  if(War.pose>0)War.pose--;


  if(War.spawnPause>0)War.spawnPause--;


  // flechas do arqueiro (não bloqueia spawn)


  if(War.arrows && War.arrows.length){


    for(const a of War.arrows){


      a.x+=6; a.life--;


      for(const e of War.enemies){


        if(e.hp>0 && !e.dead && Math.abs(a.x-e.x)<20 && a.life>0 && !a.hit){


          e.hp--; a.hit=true; e.hit=8;


          if(e.hp<=0){


            e.hp=0; e.dead=18;


            // conta kill da flecha para a onda não travar


            War.kills++; War.waveKills++;


            $('#kills').textContent=String(War.kills);


            if(War.waveKills>=(War.wave===1?3:4)&&War.wave<3){War.wave++;War.waveKills=0;War.enemies=[];War.spawnPause=70;showWaveBanner(War.wave);SFX.win();}


          }


        }


      }


    }


    War.arrows=War.arrows.filter(a=>a.life>0 && a.x<War.w);


  }


  // spawn sempre ativo (fora do if de flechas)


  if(War.spawnPause>0){ /* pausa entre ondas */ }


  else {


    War.spawnTimer++;


    if(War.spawnTimer>75){ War.spawnTimer=0; spawnViking(); }


  }


  if(War.player.charging){War.player.charge=Math.min(100,War.player.charge+2.2);$('#charge-fill').style.width=War.player.charge+'%';}


  if(War.player.attacking>0)War.player.attacking--;


  if(War.player.cooldown>0)War.player.cooldown--;


  if(War.player.defending>0)War.player.defending--;


  if(War.player.defendCd>0)War.player.defendCd--;


  if(War.shake>0)War.shake--;


  updateDefendBtn();


  const p=War.player,reach=p.attacking>(p._strong?5:6);


  const spdScale=War.slowMo>0?0.3:1;


  for(const e of War.enemies){


    if(e.dead>0){e.dead--;continue;}


    e.x-=e.speed*spdScale;if(e.hit>0)e.hit--;


    const dist=e.x-(p.x+p.w);


    e.telegraph=(dist<55&&dist>0&&e.hp>0);


    if(e.telegraph&&!e._grunted){ e._grunted=true; SFX.grunt(); }


    if(e.telegraph&&!War._tipDefend){War._tipDefend=true;const tip=$('#tip-war');if(tip){tip.textContent='DEFENDA agora!';tip.classList.remove('fade');}}


    if(reach&&e.hit===0&&e.hp>0){


      const ax=p.x+p.w;


      if(e.x<ax+36&&e.x+e.w>ax&&Math.abs(e.y-p.y)<40){


        const dmg=p._strong?2:1;e.hp-=dmg;e.hit=12;


        if(G.blood){ e.blood=8; }


        if(e.hp<=0){


          e.hp=0;e.dead=18;War.kills++;War.waveKills++;


          $('#kills').textContent=String(War.kills);SFX.ok();


          const need=War.wave===1?2:3;


          if(War.waveKills>=need){


            if(War.wave>=3){


              War.slowMo=25;War.won=true;War.pose=40;


              const st=War.hitsTaken===0?3:War.hitsTaken===1?2:1;


              setTimeout(()=>{stopWar();finishPhase(3,st,[


                {ok:true,text:'Sobreviveu às 3 ondas'},


                {ok:War.hitsTaken===0,text:'Sem tomar dano (★★★)'},


                {ok:War.blocks>0,text:'Usou DEFENDER ('+War.blocks+')'},


              ]);},800);


            }else{


              War.wave++;War.waveKills=0;War.enemies=[];War.spawnPause=70;


              War.arrows.push({x:30,y:War.ground-60,life:40});


              showWaveBanner(War.wave);SFX.win();


            }


          }


        }else SFX.hit();


      }


    }


    if(e.hp>0&&e.dead===0&&e.x<p.x+p.w-4){


      if(p.defending>0){


        e.x=p.x+p.w+30;e.hit=15;War.blocks++;G.totalBlocks=(G.totalBlocks||0)+1;save();


        SFX.block();War.shake=4;


        const bhh=$('#block-hud'); if(bhh) bhh.textContent=String(War.blocks);


        const fl=$('#war-flash');fl.classList.remove('hide');clearTimeout(fl._t);fl._t=setTimeout(()=>fl.classList.add('hide'),450);


      }else{


        e.dead=12;e.hp=0;War.hp--;War.hitsTaken++;War.shake=10;SFX.bad();


        War.bannerHp=Math.max(0,War.bannerHp-1);


        $('#hp-fill').style.width=Math.max(0,(War.hp/War.maxHp)*100)+'%';


        $('#banner-fill')?.style.setProperty('--b',(War.bannerHp/3)*100+'%');


        if(War.hp<=0||War.bannerHp<=0){War.lost=true;showMsg('#war-msg','OS VIKINGS AVANÇARAM!\nToca para tentar de novo',startWar);}


      }


    }


  }


  War.enemies=War.enemies.filter(e=>e.dead>0||(e.hp>0&&e.x>-40));


}


function drawWar(){


  const ctx=War.ctx,w=War.w,h=War.h;if(!ctx)return;


  const sh=War.shake?(Math.random()*4-2):0;


  ctx.save();ctx.translate(sh,sh);


  if(War.slowMo>0)ctx.fillStyle='#12141c';else ctx.fillStyle='#1a2030';


  ctx.fillRect(0,0,w,h);


  ctx.fillStyle='#152218';ctx.beginPath();ctx.moveTo(0,h*.55);ctx.lineTo(w*.3,h*.42);ctx.lineTo(w*.6,h*.5);ctx.lineTo(w,h*.4);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();


  // distant campfire prop


  const fx=w*0.72, fy=War.ground-8;


  ctx.fillStyle='#0a0a10'; ctx.fillRect(fx-1,fy-6,8,8);


  ctx.fillStyle='#c06020'; ctx.fillRect(fx,fy-5,6,5);


  ctx.fillStyle='#ffe080'; ctx.fillRect(fx+1,fy-4,4,3);


  // fallen shield prop


  ctx.fillStyle='#0a0a10'; ctx.fillRect(w*0.35, War.ground-10, 12, 9);


  ctx.fillStyle='#8a9aaa'; ctx.fillRect(w*0.35+1, War.ground-9, 10, 7);


  ctx.fillStyle='#c04040'; ctx.fillRect(w*0.35+4, War.ground-7, 4, 3);


  // tiled ground grass/dirt


  ctx.fillStyle='#3a3428';ctx.fillRect(0,War.ground,w,h-War.ground);


  for(let i=0;i<w;i+=8){


    ctx.fillStyle=(i%16===0)?'#4a4430':'#2a2818';


    ctx.fillRect(i, War.ground, 8, 3);


    ctx.fillStyle='#2e5a2e';


    ctx.fillRect(i+2, War.ground-2, 3, 2);


  }


  // banner pole - more pixel detail + cracks


  ctx.fillStyle='#0a0a10'; ctx.fillRect(13,War.ground-102,26,32);


  ctx.fillStyle='#c8c8d0'; ctx.fillRect(14,War.ground-100,24,28);


  ctx.fillStyle='#e8e8f0'; ctx.fillRect(15,War.ground-99,22,3);


  const bh=War.bannerHp??3;


  const red=bh<=1?'#6a2020':bh===2?'#a03030':'#c04040';


  const redL=bh<=1?'#8a3030':bh===2?'#c05050':'#e05050';


  ctx.fillStyle=red; ctx.fillRect(24,War.ground-100,4,28);


  ctx.fillStyle=redL; ctx.fillRect(14,War.ground-92,24,6);


  ctx.fillStyle='#ffe080'; ctx.fillRect(20,War.ground-90,4,3); // emblem


  if(bh<=2){ctx.fillStyle='#1a1210';ctx.fillRect(16,War.ground-85,8,2);ctx.fillRect(22,War.ground-78,6,2);}


  if(bh<=1){ctx.fillRect(18,War.ground-95,10,2);ctx.fillRect(20,War.ground-70,4,8);}


  // ally archer


  ctx.fillStyle='#3a5a3a';ctx.fillRect(8,War.ground-36,12,20);


  ctx.fillStyle='#e0b898';ctx.fillRect(10,War.ground-44,8,10);


  if(War.arrows){for(const a of War.arrows){ctx.fillStyle='#c8a060';ctx.fillRect(a.x,a.y,10,2);}}


  const p=War.player;


  const walkF = Math.floor(Date.now()/160)%2;


  const x=p.x, y=p.y-(War.pose>0?6:0)+(p.attacking||p.defending||War.pose?0:walkF);


  if(p.defending>0){


    ctx.fillStyle='rgba(126,200,255,0.3)';ctx.fillRect(x-10,y,p.w+16,p.h);


    // arm shield raised


    ctx.fillStyle='#c8d0d8'; ctx.fillRect(x+20,y+8,14,18);


    ctx.fillStyle='#7ec8ff'; ctx.fillRect(x+22,y+10,10,14);


    ctx.fillStyle='#c04040'; ctx.fillRect(x+26,y+8,2,18); ctx.fillRect(x+20,y+15,14,2);


  }


  ctx.fillStyle='#2a4a7a';ctx.fillRect(x+4,y+13,22,19);


  ctx.fillStyle='#3a6aaa';ctx.fillRect(x+6,y+15,18,14);


  ctx.fillStyle='#0a0a10';ctx.fillRect(x+7,y+1,16,15);


  ctx.fillStyle='#e0b898';ctx.fillRect(x+8,y+2,14,13);


  ctx.fillStyle='#f0d0b0';ctx.fillRect(x+9,y+3,12,3);


  ctx.fillStyle='#1a1210';ctx.fillRect(x+10,y+7,3,3);ctx.fillRect(x+16,y+7,3,3);


  ctx.fillStyle='#5a3a18';ctx.fillRect(x+8,y,14,5);


  ctx.fillStyle='#7a5a28';ctx.fillRect(x+9,y,12,2);


  ctx.fillStyle='#d8d0c0';ctx.fillRect(x-6,y+12,12,18);


  ctx.fillStyle='#c04040';ctx.fillRect(x-2,y+12,4,18);ctx.fillRect(x-6,y+19,12,4);


  if(p.charging||p.charge>40){ctx.fillStyle='#ffe080';ctx.fillRect(x+22,y+4,6,18);}


  if(p.attacking>0||War.pose>0){ctx.fillStyle=p._strong||War.pose>0?'#ffe080':'#d8d8e0';ctx.fillRect(x+34,y-(War.pose>0?12:2),p._strong||War.pose?7:5,War.pose>0?30:22);}


  else{ctx.fillStyle='#d8d8e0';ctx.fillRect(x+24,y+6,4,16);}


  // legs 2-frame walk


  if(!p.defending && !War.pose){


    ctx.fillStyle='#1a2030';


    if(walkF===0){ ctx.fillRect(x+6,y+32,5,6); ctx.fillRect(x+16,y+32,5,5); }


    else { ctx.fillRect(x+6,y+32,5,5); ctx.fillRect(x+16,y+32,5,6); }


  }


  for(const e of War.enemies){


    const dying = e.dead>0;


    const ex=e.x, ey=e.y+(dying?(18-e.dead)*2:0);


    const flash=e.hit>0; const alpha=dying?e.dead/18:1;


    ctx.globalAlpha=alpha;


    const body=flash?'#ffffff':(e.tank?'#5a3a20':'#6a4a28');


    const bodyL=flash?'#ffffff':(e.tank?'#7a5a38':'#8a6a40');


    // outline


    ctx.fillStyle='#0a0a10';


    ctx.fillRect(ex+2,ey+12,22,22);


    ctx.fillRect(ex+5,ey+2,16,14);


    // death pose: arms out


    if(dying){


      ctx.fillStyle=body;


      ctx.fillRect(ex-6,ey+14,8,4);


      ctx.fillRect(ex+20,ey+14,8,4);


    }


    // body


    ctx.fillStyle=body; ctx.fillRect(ex+3,ey+13,20,19);


    ctx.fillStyle=bodyL; ctx.fillRect(ex+4,ey+14,16,4);


    // head


    ctx.fillStyle=flash?'#fff':'#d0a888'; ctx.fillRect(ex+6,ey+3,14,12);


    ctx.fillStyle=flash?'#fff':'#e0c0a0'; ctx.fillRect(ex+7,ey+4,12,3);


    // eyes


    ctx.fillStyle='#1a1210'; ctx.fillRect(ex+8,ey+7,3,3); ctx.fillRect(ex+14,ey+7,3,3);


    // helmet


    ctx.fillStyle='#8a8a94'; ctx.fillRect(ex+5,ey-1,16,6);


    ctx.fillStyle='#c8c8d0'; ctx.fillRect(ex+6,ey-1,14,2);


    ctx.fillStyle='#e8e0c8'; ctx.fillRect(ex+2,ey-9,4,11); ctx.fillRect(ex+20,ey-9,4,11);


    if(e.tank){


      ctx.fillStyle='#0a0a10'; ctx.fillRect(ex+17,ey+13,10,16);


      ctx.fillStyle='#a09080'; ctx.fillRect(ex+18,ey+14,8,14);


      ctx.fillStyle='#c0b0a0'; ctx.fillRect(ex+19,ey+15,6,3);


    } else {


      ctx.fillStyle='#0a0a10'; ctx.fillRect(ex-3,ey+7,5,22);


      ctx.fillStyle='#6a4a28'; ctx.fillRect(ex-2,ey+8,4,20);


      ctx.fillStyle='#0a0a10'; ctx.fillRect(ex-11,ey+4,14,11);


      ctx.fillStyle='#b0b0b8'; ctx.fillRect(ex-10,ey+5,12,9);


      ctx.fillStyle='#d0d0d8'; ctx.fillRect(ex-9,ey+6,10,2);


    }


    if(e.maxHp>1&&e.hp>0){ctx.fillStyle='#ff5e5b';for(let i=0;i<e.hp;i++)ctx.fillRect(ex+6+i*6,ey-14,5,3);}


    if(e.telegraph&&e.hp>0){ctx.fillStyle='rgba(255,80,60,0.45)';ctx.fillRect(ex-4,ey-4,e.w+8,e.h+8);ctx.fillStyle='#ff5e5b';ctx.fillRect(ex+8,ey-16,10,4);}


    if(e.blood>0 && G.blood){


      ctx.fillStyle='#a01020';


      ctx.fillRect(ex+8,ey+10,3,3); ctx.fillRect(ex+14,ey+16,2,2); ctx.fillRect(ex+6,ey+20,2,2);


      e.blood--;


    }


    ctx.globalAlpha=1;


  }


  if(p.attacking>6){ctx.strokeStyle=p._strong?'#ffe080':'#e8e0c0';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x+p.w,p.y+16,28,-0.9,0.6);ctx.stroke();}


  ctx.restore();


}





/* ========== PARTY ========== */


const Party={running:false,raf:0,canvas:null,ctx:null,w:0,h:0,player:{x:0,y:0,w:22,h:34,biting:0},guests:[],bites:0,goal:2,heat:0,floorY:0,won:false,lost:false,keys:{left:false,right:false},streak:0,bestStreak:0,goldBitten:false,distract:0};


function startParty(){


  stopParty();


  Object.assign(Party,{bites:0,heat:0,won:false,lost:false,guests:[],streak:0,bestStreak:0,goldBitten:false,distract:0});


  Party.player.biting=0; Party.player.crouch=0;


  $('#bites').textContent='0';


  const gld=$('#gold-hud');if(gld){gld.textContent='◆';gld.classList.remove('got');}


  $$('#target-list i').forEach(i=>i.classList.remove('on'));


  setHeat(0);setPartyHint('Olho = perigo · Pegue o dourado');


  $('#polaroid')?.classList.add('hide');


  Party.normalBitten=0;


  const msg=$('#party-msg');msg.classList.add('hide');msg.textContent='';msg.onclick=null;


  $('#party-bite-fx').classList.add('hide');showTip('tip-party',4000);


  const canvas=$('#party-canvas');Party.canvas=canvas;Party.ctx=canvas.getContext('2d');


  const rect=canvas.parentElement.getBoundingClientRect();


  const dpr=Math.min(devicePixelRatio||1,2);


  const cssW=rect.width||360,cssH=Math.max(200,(rect.height||400)-100);


  canvas.width=cssW*dpr;canvas.height=cssH*dpr;canvas.style.width=cssW+'px';canvas.style.height=cssH+'px';


  Party.ctx.setTransform(dpr,0,0,dpr,0,0);Party.w=cssW;Party.h=cssH;Party.floorY=cssH-28;


  Party.player.x=cssW*0.5;Party.player.y=Party.floorY-Party.player.h;


  const colors=['#c07090','#70a0c0','#c0a060','#80c090','#b080d0','#d09070'];


  for(let i=0;i<6;i++){


    const slow = i===0;


    Party.guests.push({


      x:50+(i/5)*(cssW-100), y:Party.floorY-34, w:20, h:34,


      vx:(i%2===0?-1:1)*(slow?0.18:0.35+Math.random()*0.25),


      color:colors[i%colors.length], bitten:false, alert:0,


      lookTimer:50+i*15, special:i===3, danger:false, dizzy:0, slow


    });


  }


  Party.running=true;loopParty();


}


function stopParty(){Party.running=false;if(Party.raf)cancelAnimationFrame(Party.raf);}


function setHeat(v){Party.heat=Math.max(0,Math.min(100,v));$('#heat-fill')?.style.setProperty('--h',Party.heat+'%');}


function setPartyHint(t){const el=$('#party-hint');if(el)el.textContent=t;}


function partyMove(dir){if(!Party.running||Party.won||Party.lost)return;Party.player.x+=dir*3.4;Party.player.x=Math.max(16,Math.min(Party.w-16,Party.player.x));}


$('#p-left').ontouchstart=e=>{e.preventDefault();Party.keys.left=true;};


$('#p-left').ontouchend=()=>{Party.keys.left=false;};


$('#p-right').ontouchstart=e=>{e.preventDefault();Party.keys.right=true;};


$('#p-right').ontouchend=()=>{Party.keys.right=false;};


$('#p-left').onmousedown=()=>{Party.keys.left=true;};


$('#p-left').onmouseup=()=>{Party.keys.left=false;};


$('#p-left').onmouseleave=()=>{Party.keys.left=false;};


$('#p-right').onmousedown=()=>{Party.keys.right=true;};


$('#p-right').onmouseup=()=>{Party.keys.right=false;};


$('#p-right').onmouseleave=()=>{Party.keys.right=false;};


$('#p-bite').onclick=()=>tryBite();


$('#p-distract').onclick=()=>{

  const P=Party;if(!P.running||P.won||P.lost||P.tcd>0)return;

  const tx=Math.max(24,Math.min(P.w-24,P.player.x+(P.face||1)*130));P.tx=tx;P.tl=120;P.tcd=Math.max(120,300-60*assistLvl('party'));

  SFX.tone(1400,.15,'triangle',.06);setTimeout(()=>SFX.tone(1900,.1,'triangle',.05),90);

  P.guests.forEach(g=>{if(!g.bitten&&Math.abs(g.x-tx)<110)g.dist=120;});

  setPartyHint('Tlim! Quem está perto olha pra taça');

};



function nearestGuest(){let best=null,bestD=999;for(const g of Party.guests){if(g.bitten)continue;const d=Math.abs(g.x-Party.player.x);if(d<bestD){bestD=d;best=g;}}return bestD<36?best:null;}


function isWatched(target){


  if(Party.distract>0)return false;


  for(const g of Party.guests){if(g===target||g.bitten||g.dist>0)continue;if(Math.abs(g.x-target.x)<70||Math.abs(g.x-Party.player.x)<70)return true;}


  return false;


}


function updateDangerFlags(){


  const target=nearestGuest();


  for(const g of Party.guests)g.danger=false;


  if(!target||Party.distract>0)return;


  for(const g of Party.guests){if(g===target||g.bitten||g.dist>0)continue;if(Math.abs(g.x-target.x)<70||Math.abs(g.x-Party.player.x)<70)g.danger=true;}


}


function tryBite(){


  if(!Party.running||Party.won||Party.lost||Party.player.biting>0)return;


  const g=nearestGuest();


  if(!g){setPartyHint('Chegue mais perto');return;}


  if(isWatched(g)){


    for(const o of Party.guests){if(o===g||o.bitten)continue;if(Math.abs(o.x-g.x)<70||Math.abs(o.x-Party.player.x)<70)o.alert=70;}


    Party.streak=0;setHeat(Party.heat+15);setPartyHint('Alguém viu!');SFX.bad();


    if(Party.heat>=100){Party.lost=true;showMsg('#party-msg','DESCUBERTO!\nToca para tentar de novo',startParty);}


    return;


  }


  Party.player.biting=20; Party.player.crouch=18;


  g.bitten=true;g.vx=0;g.dizzy=40;


  const fx=$('#party-bite-fx');fx.classList.remove('hide');setTimeout(()=>fx.classList.add('hide'),200);


  if(g.special){


    Party.goldBitten=true;


    const gld=$('#gold-hud');if(gld)gld.classList.add('got');


    const tg=$('#target-list i.gold'); if(tg) tg.classList.add('on');


    const pol=$('#polaroid'); if(pol){ pol.classList.remove('hide'); setTimeout(()=>pol.classList.add('hide'),900); }


  } else {


    Party.bites=Math.min(Party.goal,Party.bites+1);


    $('#bites').textContent=String(Party.bites);


    const slot=Party.bites-1;


    const ti=$(`#target-list i[data-t="${slot}"]`); if(ti) ti.classList.add('on');


  }


  Party.streak++;if(Party.streak>Party.bestStreak)Party.bestStreak=Party.streak;


  const streakTxt=Party.streak>=2?' · combo x'+Party.streak:'';


  setPartyHint((g.special?'Dourado!':'Mordida!')+streakTxt);setHeat(Party.heat-10);SFX.bite();


  if(Party.bites>=Party.goal&&Party.goldBitten){


    Party.won=true;


    const st=(Party.heat<20&&Party.bestStreak>=3)?3:Party.heat<50?2:1;


    setTimeout(()=>{


      stopParty();


      setPartyHint('A lua observa...');


      // balcony/moon fade via overlay color already in canvas


      setTimeout(()=>{finishPhase(4,st,[


        {ok:true,text:'3 mordidas + dourado'},


        {ok:Party.heat<20,text:'Alerta baixo no fim'},


        {ok:Party.bestStreak>=3,text:'Combo de 3 limpas (★★★)'},


      ]);},500);


    },600);


  }else if(Party.bites>=Party.goal&&!Party.goldBitten)setPartyHint('Falta o DOURADO!');


  else if(Party.goldBitten)setPartyHint('Dourado ok · Faltam '+(Party.goal-Party.bites));


}


function loopParty(){if(!Party.running)return;Party.raf=requestAnimationFrame(loopParty);updateParty();drawParty();}


function updateParty(){


  if(Party.won||Party.lost)return;


  if(Party.keys.left)partyMove(-1);if(Party.keys.right)partyMove(1);


  if(Party.player.biting>0)Party.player.biting--;


  if(Party.player.crouch>0)Party.player.crouch--;


  if(Party.distract>0){ Party.distract--; if(Party.distract===0) $('#p-distract').classList.add('ready'); }


  else { $('#p-distract').classList.add('ready'); }


  if(Party.heat>0&&Math.random()<0.025)setHeat(Party.heat-1);


  // look count


  let looking=0;


  for(const g of Party.guests){ if(!g.bitten && (g.danger||g.alert>0)) looking++; }


  const lc=$('#look-count');


  if(lc){


    if(looking>0){ lc.textContent=looking+' olhando'; lc.classList.remove('hide'); }


    else lc.classList.add('hide');


  }


  for(const g of Party.guests){


    if(g.bitten){if(g.dizzy>0)g.dizzy--;continue;}


    if(g.alert>0)g.alert--;


    g.x+=g.vx;


    if(g.x<24){g.x=24;g.vx=Math.abs(g.vx);}


    if(g.x>Party.w-24){g.x=Party.w-24;g.vx=-Math.abs(g.vx);}


    g.lookTimer--;if(g.lookTimer<=0){g.lookTimer=40+Math.random()*80;if(Math.random()<0.4)g.vx*=-1;}


  }


  updateDangerFlags();


  const near=nearestGuest();


  const hintEl=$('#party-hint');


  if(near&&!Party.player.biting){


    if(isWatched(near)){ setPartyHint('PERIGO — olho nos outros'); hintEl?.classList.remove('party-hint-safe'); }


    else { setPartyHint('agora — seguro'); hintEl?.classList.add('party-hint-safe'); }


  }


}


function drawParty(){


  const ctx=Party.ctx,w=Party.w,h=Party.h;if(!ctx)return;


  ctx.fillStyle='#1a1028';ctx.fillRect(0,0,w,h);


  ctx.fillStyle='#241830';ctx.fillRect(0,0,w,Party.floorY-40);


  // windows + festoons (repeating props)


  for(let i=0;i<3;i++){


    const wx = 24 + i*(w/3);


    ctx.fillStyle='#0a0a10'; ctx.fillRect(wx-1, 28, 22, 26);


    ctx.fillStyle='#3a5080'; ctx.fillRect(wx, 29, 20, 24);


    ctx.fillStyle='#6a90c0'; ctx.fillRect(wx+2, 31, 7, 8);


    ctx.fillStyle='#0a0a10'; ctx.fillRect(wx+9, 29, 2, 24);


    ctx.fillRect(wx, 40, 20, 2);


    // festoon


    ctx.fillStyle=['#ff6b9d','#ffd700','#7ec8ff'][i];


    ctx.fillRect(wx-8, 22, 36, 3);


    ctx.fillRect(wx-6, 20, 3, 5);


    ctx.fillRect(wx+16, 20, 3, 5);


  }


  for(let i=0;i<10;i++){const lx=12+i*(w/10);ctx.fillStyle=['#ff6b9d','#ffd700','#7ec8ff','#5dd39e','#c084fc'][i%5];ctx.fillRect(lx,16,6,6);}


  // dance floor blinking tiles


  const t0=Date.now()/200;


  for(let row=0;row<3;row++){


    for(let col=0;col<8;col++){


      const on=((col+row+Math.floor(t0))%2)===0;


      ctx.fillStyle=on?'#3a2850':'#2a1840';


      ctx.fillRect(20+col*((w-40)/8), Party.floorY-36+row*10, (w-40)/8-2, 8);


    }


  }


  // table invite already DOM; door for exit


  ctx.fillStyle='#4a3050'; ctx.fillRect(w-28, Party.floorY-70, 18, 50);


  ctx.fillStyle='#2a1830'; ctx.fillRect(w-24, Party.floorY-60, 10, 30);


  // glass distraction prop


  ctx.fillStyle=Party.distract>0?'#ffe080':'#c0d0e0';ctx.fillRect(w*0.75,Party.floorY-55,10,20);


  ctx.fillStyle='#fff8';ctx.fillRect(w*0.75+2,Party.floorY-53,4,8);


  ctx.fillStyle='#2a2238';ctx.fillRect(0,Party.floorY-40,w,40);


  ctx.fillStyle='#1e1830';ctx.fillRect(0,Party.floorY,w,h-Party.floorY);





  // arrow to gold if needed


  if(!Party.goldBitten){


    const gold=Party.guests.find(g=>g.special&&!g.bitten);


    if(gold){


      ctx.fillStyle='#ffd700';


      const ax=gold.x,ay=gold.y-22;


      ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax-5,ay-8);ctx.lineTo(ax+5,ay-8);ctx.fill();


    }


  }





  // table prop on canvas


  ctx.fillStyle='#0a0a10'; ctx.fillRect(w*0.5-18, Party.floorY-28, 36, 16);


  ctx.fillStyle='#6a4a30'; ctx.fillRect(w*0.5-17, Party.floorY-27, 34, 14);


  ctx.fillStyle='#8a6a48'; ctx.fillRect(w*0.5-15, Party.floorY-26, 30, 3);


  ctx.fillStyle='#f5ead0'; ctx.fillRect(w*0.5-10, Party.floorY-24, 20, 8);


  ctx.fillStyle='#ff6b9d'; try{ctx.font='6px monospace';ctx.fillText('2a', w*0.5-6, Party.floorY-18);}catch(_){}





  for(const g of Party.guests){


    const x=g.x-g.w/2,y=g.y;


    if(g.bitten)ctx.globalAlpha=0.45;


    // outline


    ctx.fillStyle='#0a0a10';


    ctx.fillRect(x+1,y+11,18,16);


    ctx.fillRect(x+3,y+1,14,14);


    ctx.fillStyle=g.special?'#ffd700':g.color;ctx.fillRect(x+2,y+12,16,14);


    ctx.fillStyle=g.special?'#ffe680':g.color; ctx.globalAlpha=(g.bitten?0.45:1)*0.5;


    ctx.fillRect(x+3,y+13,14,3);


    ctx.globalAlpha=g.bitten?0.45:1;


    ctx.fillStyle='#e8c4a8';ctx.fillRect(x+4,y+2,12,12);


    ctx.fillStyle='#f0d8c0';ctx.fillRect(x+5,y+3,10,3);


    ctx.fillStyle='#1a1210';ctx.fillRect(x+6,y+6,2,2);ctx.fillRect(x+11,y+6,2,2);


    ctx.fillStyle='#2a1a10';ctx.fillRect(x+4,y,12,5);


    ctx.fillStyle='#3a2a18';ctx.fillRect(x+5,y,10,2);


    if(g.bitten||g.dizzy>0){ctx.fillStyle='#ff5e5b';ctx.fillRect(x+14,y+8,3,3);ctx.fillRect(x+3,y+8,3,3);}


    ctx.globalAlpha=1;


    if((g.danger||g.alert>0)&&!g.bitten){


      const big=g.alert>0||(g.danger&&Math.abs(g.x-Party.player.x)<50);


      ctx.fillStyle='#fff';ctx.fillRect(g.x-(big?6:4),y-(big?14:12),big?12:8,big?8:6);


      ctx.fillStyle='#1a1210';ctx.fillRect(g.x-2,y-(big?12:10),4,4);


      if(g.danger){ctx.fillStyle='#ff5e5b';ctx.fillRect(g.x-6,y-16,12,2);}


    }


    if(g.special&&!g.bitten){ctx.fillStyle='#ffd700';ctx.fillRect(g.x-2,y-6,4,3);}


  }


  // combo


  if(Party.streak>=2){ctx.fillStyle='#ff6b9d';ctx.font='10px monospace';ctx.fillText('x'+Party.streak,Party.player.x-8,Party.player.y-10);}


  const p=Party.player;


  const walkF = Math.floor(Date.now()/140)%2;


  const moving = Party.keys.left || Party.keys.right || Party.won;


  let x=p.x-p.w/2, y=p.y+(p.crouch>0?6:0)+(moving && !p.crouch ? walkF : 0);


  if(Party.won){ x = Math.min(x+2, Party.w-40); }


  ctx.fillStyle='#0a0a10';ctx.fillRect(x+1,y+11,20,18);


  ctx.fillStyle='#14101c';ctx.fillRect(x+2,y+12,18,16);


  ctx.fillStyle='#2a2040';ctx.fillRect(x+3,y+13,16,3);


  // cape sways with walk


  const capeX = x-3-(moving && walkF ? 1 : 0);


  ctx.fillStyle='#0a0a10'; ctx.fillRect(capeX,y+9,8,20);


  ctx.fillStyle='#2a1040'; ctx.fillRect(capeX+1,y+10,6,18);


  ctx.fillStyle='#4a2080'; ctx.fillRect(capeX+2,y+11,4,4);


  ctx.fillStyle='#0a0a10';ctx.fillRect(x+4,y+1,14,14);


  ctx.fillStyle='#e8d4c4';ctx.fillRect(x+5,y+2,12,12);


  ctx.fillStyle='#f0e0d0';ctx.fillRect(x+6,y+3,10,3);


  ctx.fillStyle='#0a0a12';ctx.fillRect(x+4,y,14,6);


  ctx.fillStyle='#1a1020';ctx.fillRect(x+5,y,12,2);


  ctx.fillStyle=p.biting>0?'#ff2030':'#1a1210';ctx.fillRect(x+7,y+6,3,2);ctx.fillRect(x+12,y+6,3,2);


  // legs 2-frame


  if(moving && !p.crouch){


    ctx.fillStyle='#0a0a12';


    if(walkF===0){ ctx.fillRect(x+4,y+28,5,5); ctx.fillRect(x+12,y+28,5,4); }


    else { ctx.fillRect(x+4,y+28,5,4); ctx.fillRect(x+12,y+28,5,5); }


  }


}





/* ========== FINALE ========== */


const MEM_STORIES=['Luck abanando o rabo na cozinha...','A estrada, a paisagem, a gente no banco da frente...','Dois anos. E o melhor ainda está por vir.'];


const MEM_FRAMES=['Quadro: Luck no pote cheio.','Quadro: estrada e mão na mão.','Quadro: nós dois, pra sempre.'];


const MEM_SLIDES=['Slide: Luck feliz e o pote fumegando.','Slide: por do sol na estrada, dedos entrelaçados.','Slide: um abraço de dois anos — e contando.'];


let memGot=0,chestClicks=0,memHolding=null,memHoldRaf=0,memHoldVal=0;


function startFinale(){


  // calmer ambient for finale


  SFX.stopMusic();


  if(!G.mute && G.musicOn){


    SFX.ensure();


    let s=0;


    SFX.musicTimer=setInterval(()=>{


      if(G.mute||!G.musicOn)return;


      SFX.tone([220,246,262,246][s%4],.5,'sine',0.02);


      s++;


    },900);


  }


  memGot=0;chestClicks=0;memHolding=null;


  $('#btn-replay-map')?.classList.add('hide');


  $('#hug-scene')?.classList.add('hide');


  $('#glitter-date')?.classList.add('hide');


  const letter=$('#finale-letter'); if(letter) letter.style.transform='';


  const mc=$('#mem-count');if(mc)mc.textContent='0';


  $('#finale-msg').classList.add('hide');$('#finale-msg').textContent='';


  $('#mem-story').textContent='Segure uma memória';


  $('#mem-frame').classList.add('hide');$('#btn-final-chest').classList.add('hide');


  $('#chest-step').classList.add('hide');$('#mem-hold').classList.add('hide');


  document.querySelectorAll('.mem').forEach((m,i)=>{


    m.classList.remove('got');


    const pages=['Pág. 1','Pág. 2','Pág. 3'];


    if(!m.dataset.base) m.dataset.base=m.textContent;


    m.textContent=pages[i]||m.dataset.base;


  });


  // signature reset


  const sn=$('#sign-name');if(sn)sn.textContent='';


  showTip('tip-finale',4000);


  if(G.finalOpened){


    document.querySelectorAll('.mem').forEach(m=>m.classList.add('got'));


    memGot=3;if(mc)mc.textContent='3';


    $('#btn-final-chest').classList.remove('hide');


    if(sn)sn.textContent='Lucas';


    $('#finale-msg').textContent='Você já abriu o baú final.\nO verdadeiro presente está fora do jogo.';


    $('#finale-msg').classList.remove('hide');


  }else{


    // type signature slowly


    typeSign();


  }


}


function typeSign(){


  const sn=$('#sign-name');if(!sn)return;


  const full='Lucas';let i=0;sn.textContent='';


  const t=setInterval(()=>{sn.textContent=full.slice(0,++i);if(i>=full.length)clearInterval(t);},120);


}


document.querySelectorAll('.mem').forEach(btn=>{


  btn.addEventListener('pointerdown',e=>{


    e.preventDefault();


    if(btn.classList.contains('got')||memHolding)return;


    memHolding=btn;memHoldVal=0;


    $('#mem-hold').classList.remove('hide');


    $('#mem-hold-fill').style.width='0%';


    const need=700;


    function tick(){


      if(!memHolding)return;


      memHoldVal+=16;


      $('#mem-hold-fill').style.width=Math.min(100,(memHoldVal/need)*100)+'%';


      if(memHoldVal>=need){


        const b=memHolding;memHolding=null;


        $('#mem-hold').classList.add('hide');


        b.classList.add('got');


        const idx=+b.dataset.m;memGot++;


        $('#mem-count').textContent=String(memGot);


        $('#mem-story').textContent=MEM_STORIES[idx]||'';


        const fr=$('#mem-frame');fr.textContent=MEM_FRAMES[idx]||'';fr.classList.remove('hide');


        const sl=$('#mem-slide'); if(sl){ sl.textContent=MEM_SLIDES[idx]||''; sl.classList.remove('hide'); }


        SFX.ok();


        if(memGot>=3){$('#btn-final-chest').classList.remove('hide');$('#mem-story').textContent='As três memórias se unem.';}


        return;


      }


      memHoldRaf=requestAnimationFrame(tick);


    }


    cancelAnimationFrame(memHoldRaf);memHoldRaf=requestAnimationFrame(tick);


  });


  btn.addEventListener('pointerup',()=>{memHolding=null;$('#mem-hold').classList.add('hide');});


  btn.addEventListener('pointerleave',()=>{memHolding=null;$('#mem-hold').classList.add('hide');});


});


$('#btn-final-chest').onclick=()=>{


  if(memGot<3&&!G.finalOpened){SFX.bad();return;}


  chestClicks++;


  const st=$('#chest-step');st.classList.remove('hide');


  const g=$('#game').getBoundingClientRect();


  burst(g.width/2, g.height*0.55);


  const gd=$('#glitter-date');


  if(chestClicks===1){st.textContent='A tampa range...';SFX.open(); if(gd) gd.classList.remove('hide');}


  else if(chestClicks===2){st.textContent='Um brilho escapa...';SFX.ok();}


  else{


    st.textContent='Presente revelado!';


    G.finalOpened=true;if(!G.done.includes(5))G.done.push(5);save();refreshMap();


    const letter=$('#finale-letter');


    if(letter){ letter.style.transition='transform .6s steps(4)'; letter.style.transform='translateY(-12px)'; }


    const hug=$('#hug-scene'); if(hug){ hug.classList.remove('hide'); hug.textContent='L + L'; }


    $('#finale-msg').textContent='Baú aberto!\nAqui entra o seu presente real.';


    $('#finale-msg').classList.remove('hide');


    $('#btn-replay-map')?.classList.remove('hide');


    SFX.win();


    ALL_STICKERS.forEach(s=>{if(!G.stickers.find(x=>x.id===s.id))G.stickers.push({...s,count:1});});save();


    setTimeout(()=>finishPhase(5,3,[


      {ok:true,text:'Coletou as 3 memórias'},


      {ok:true,text:'Abriu o baú (3 etapas)'},


      {ok:allThreeStars(),text:'Mestre ★★★ em todas (opcional)'},


    ]),500);


  }


};


$('#btn-replay-map')?.addEventListener('click',()=>{


  SFX.click(); refreshMap(); view('map'); showMapRecap();


});





/* REWARD + ALBUM */


function resetReward(){$('#pack').innerHTML=`<img src="${SPR.chest}" alt="">`;$('#pack').classList.remove('shake');$('#cards').classList.add('hide');$('#cards').innerHTML='';$('#btn-open').classList.remove('hide');$('#acts').classList.add('hide');}


$('#btn-open').onclick=()=>{


  SFX.open();const p=$('#pack');p.classList.add('shake');


  setTimeout(()=>{


    p.innerHTML='';const box=$('#cards');box.classList.remove('hide');


    const pack=PACKS[G.rewardPhase]||PACKS[1];


    pack.forEach(s=>{


      const has=G.stickers.find(x=>x.id===s.id);


      if(!has)G.stickers.push({...s,count:1});


      const c=document.createElement('div');c.className='card';


      const src = s.file || (SPR[s.spr]||SPR.star);


      c.innerHTML=`<img src="${src}" alt="" style="image-rendering:pixelated"><b>${s.name}</b>`;box.appendChild(c);if(s.file)pixelate(s.file,u=>{c.querySelector('img').src=u;});


    });


    save();$('#btn-open').classList.add('hide');$('#acts').classList.remove('hide');


  },400);


};


function drawAlbum(){


  const grid=$('#alb');grid.innerHTML='';let unique=0;


  for(let i=1;i<=G.total;i++){


    const cell=document.createElement('div');cell.className='cell';


    const owned=G.stickers.find(s=>s.id===i);


    if(owned){unique++;cell.classList.add('on');


      const src = owned.file || (SPR[owned.spr]||SPR.star);


      cell.innerHTML=`<img src="${src}" alt="" style="image-rendering:pixelated;width:44px;height:44px;object-fit:cover"><b>${owned.name}</b>`;if(owned.file)pixelate(owned.file,u=>{const im=cell.querySelector('img');if(im)im.src=u;});


      if((owned.count||1)>=2){const d=document.createElement('span');d.className='dup';d.textContent='x'+owned.count;cell.appendChild(d);}


      cell.onclick=()=>{SFX.click();openSticker(owned);};


    }else cell.classList.add('off');


    grid.appendChild(cell);


  }


  $('#count').textContent=unique+'/'+G.total;


  const aseal=$('#album-story-seal');


  if(aseal){ if(G.done.includes(8)) aseal.classList.remove('hide'); else aseal.classList.add('hide'); }


  const wrap=$('#album-chest-wrap');


  if(unique>=ALBUM_GOAL){wrap.classList.remove('hide');$('#btn-album-chest').onclick=()=>{SFX.win();openSecret();};}


  else wrap.classList.add('hide');


}





/* ===== VISUALIZADOR DE FIGURINHA (foto -> pixel art) ===== */


const PIX_CACHE={};


function pixelate(src,cb){


  if(PIX_CACHE[src])return cb(PIX_CACHE[src]);


  const im=new Image();


  im.onload=()=>{


    const W=96,H=128,L=8,c=document.createElement('canvas');c.width=W;c.height=H;


    const x=c.getContext('2d');x.imageSmoothingQuality='high';


    const ar=W/H,iar=im.width/im.height;let sw=im.width,sh=im.height,sx=0,sy=0;


    if(iar>ar){sw=im.height*ar;sx=(im.width-sw)/2;}else{sh=im.width/ar;sy=(im.height-sh)*0.3;}


    x.drawImage(im,sx,sy,sw,sh,0,0,W,H);


    const d=x.getImageData(0,0,W,H),a=d.data,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];


    for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){


      const i=(yy*W+xx)*4,t=(B[(yy%4)*4+xx%4]/16-0.5)*(255/(L-1));


      const lum=0.3*a[i]+0.59*a[i+1]+0.11*a[i+2];


      for(let k=0;k<3;k++){


        let v=lum+(a[i+k]-lum)*1.45;      // mais saturação


        v=(v-128)*1.3+128+t*.6;              // contraste + dither


        a[i+k]=Math.max(0,Math.min(255,Math.round(v/255*(L-1))/(L-1)*255));


      }


    }


    x.putImageData(d,0,0);


    PIX_CACHE[src]=c.toDataURL('image/png');cb(PIX_CACHE[src]);


  };


  im.onerror=()=>cb(src);


  im.src=src;


}


function openSticker(s){


  closeSticker();


  const src=s.file||(SPR[s.spr]||SPR.star);


  const m=document.createElement('div');m.id='sticker-view';


  m.innerHTML=`<div class="sv-card"><img class="sv-img" alt=""><b class="sv-name">${s.name}</b><div class="sv-btns"></div></div>`;


  document.body.appendChild(m);


  const img=m.querySelector('.sv-img'),btns=m.querySelector('.sv-btns');


  const mk=(t,fn)=>{const b=document.createElement('button');b.className='btn sm';b.textContent=t;b.onclick=fn;btns.appendChild(b);return b;};


  let pixel=true;img.style.opacity=.4;


  const show=()=>{ if(!s.file){img.src=src;img.style.opacity=1;return;}


    if(pixel)pixelate(src,u=>{img.src=u;img.style.opacity=1;}); else img.src=src; };


  show();


  if(s.file){const tb=mk('FOTO',()=>{pixel=!pixel;tb.textContent=pixel?'FOTO':'PIXEL';img.classList.toggle('real',!pixel);show();});}


  if((s.count||1)>=2)mk('TROCAR 2→1',()=>{closeSticker();tradeSticker(s);});


  mk('FECHAR',()=>{SFX.click();closeSticker();});


  m.onclick=e=>{if(e.target===m)closeSticker();};


}


function closeSticker(){const m=document.getElementById('sticker-view');if(m)m.remove();}


function tradeSticker(owned){


  if((owned.count||1)<2)return;


  const missing=ALL_STICKERS.filter(s=>!G.stickers.find(x=>x.id===s.id));if(!missing.length)return;


  owned.count-=2;if(owned.count<=0)G.stickers=G.stickers.filter(s=>s.id!==owned.id);


  G.stickers.push({...missing[Math.floor(Math.random()*missing.length)],count:1});SFX.ok();save();drawAlbum();


}





/* ========== FASE 6: SÉRIE JUNTAS ========== */


let serieScore=0,seriePos=0,serieDir=1,serieRaf=0,serieRunning=false;


function startSerie(){


  serieScore=0;seriePos=0;serieDir=1;serieRunning=true;


  $('#serie-score').textContent='0';


  $('#serie-ep').textContent='Episódio 1';


  $('#serie-msg').classList.add('hide');


  showTip('tip-serie',5000);


  function tick(){


    if(!serieRunning)return;


    seriePos+=serieDir*2.2;


    if(seriePos>=100){seriePos=100;serieDir=-1;}


    if(seriePos<=0){seriePos=0;serieDir=1;}


    $('#serie-needle').style.left=seriePos+'%';


    serieRaf=requestAnimationFrame(tick);


  }


  cancelAnimationFrame(serieRaf);tick();


}


function stopSerie(){serieRunning=false;cancelAnimationFrame(serieRaf);}


$('#btn-back-serie')?.addEventListener('click',()=>{SFX.click();stopSerie();view('map');});


$('#btn-serie-sync')?.addEventListener('click',()=>{


  if(!serieRunning)return;


  const ok=seriePos>=40&&seriePos<=60;


  if(ok){


    serieScore++;SFX.ok();


    $('#serie-score').textContent=String(serieScore);


    $('#serie-ep').textContent='Episódio '+(serieScore+1);


    if(serieScore>=5){


      serieRunning=false;


      const st=serieScore>=5?3:2;


      setTimeout(()=>finishPhase(6,st,[


        {ok:true,text:'5 sincronizações'},


        {ok:true,text:'Episódios assistidos juntos'},


        {ok:st>=3,text:'Timing perfeito (★★★)'},


      ]),400);


    }


  }else{SFX.bad();serieScore=Math.max(0,serieScore-1);$('#serie-score').textContent=String(serieScore);}


});





/* ========== FASE 7: FOTINHA ========== */


let fotoX=20,fotoY=40,fotoTimer=null,fotoLeft=10,fotoRunning=false;


function startFoto(){


  fotoX=20;fotoY=40;fotoLeft=12;fotoRunning=true;


  $('#foto-couple').style.left=fotoX+'px';$('#foto-couple').style.top=fotoY+'px';


  $('#foto-time').textContent=String(fotoLeft);


  $('#foto-msg').classList.add('hide');


  showTip('tip-foto',4000);


  clearInterval(fotoTimer);


  fotoTimer=setInterval(()=>{


    if(!fotoRunning)return;


    fotoLeft--;


    $('#foto-time').textContent=String(fotoLeft);


    if(fotoLeft<=0){


      clearInterval(fotoTimer);fotoRunning=false;


      const centered = fotoX>60&&fotoX<100&&fotoY>60&&fotoY<100;


      const st=centered?3:fotoX>40&&fotoY>40?2:1;


      finishPhase(7,st,[


        {ok:true,text:'Tirou a foto'},


        {ok:centered,text:'Casal bem no centro'},


        {ok:st>=3,text:'Enquadramento perfeito (★★★)'},


      ]);


    }


  },1000);


}


function stopFoto(){fotoRunning=false;clearInterval(fotoTimer);}


$('#btn-back-foto')?.addEventListener('click',()=>{SFX.click();stopFoto();view('map');});


function fotoMove(dx,dy){


  if(!fotoRunning)return;


  fotoX=Math.max(0,Math.min(150,fotoX+dx));


  fotoY=Math.max(0,Math.min(150,fotoY+dy));


  $('#foto-couple').style.left=fotoX+'px';


  $('#foto-couple').style.top=fotoY+'px';


}


$('#f-left')?.addEventListener('click',()=>fotoMove(-15,0));


$('#f-right')?.addEventListener('click',()=>fotoMove(15,0));


$('#f-up')?.addEventListener('click',()=>fotoMove(0,-15));


$('#f-down')?.addEventListener('click',()=>fotoMove(0,15));





/* ========== FASE 8: MENSAGEM SECRETA ========== */


const MSG_WORDS=['TE','AMO','PARA','SEMPRE','MUITO','HOJE','AMOR','NOSSO'];


const MSG_TARGET=['TE','AMO','PARA','SEMPRE'];


let msgBuilt=[],msgRunning=false;


function startMsg(){


  msgBuilt=[];msgRunning=true;


  $('#msg-progress').textContent='0';


  $('#msg-built').textContent='';


  $('#msg-result').classList.add('hide');


  $('#btn-msg-check').classList.add('hide');


  const box=$('#msg-words');box.innerHTML='';


  const shuffled=[...MSG_WORDS].sort(()=>Math.random()-0.5);


  shuffled.forEach(w=>{


    const b=document.createElement('button');


    b.className='btn sm';b.textContent=w;b.style.margin='4px';


    b.onclick=()=>{


      if(!msgRunning||msgBuilt.length>=4)return;


      msgBuilt.push(w);b.disabled=true;b.style.opacity=.4;


      $('#msg-built').textContent=msgBuilt.join(' ');


      $('#msg-progress').textContent=String(msgBuilt.length);


      if(msgBuilt.length===4)$('#btn-msg-check').classList.remove('hide');


      SFX.click();


    };


    box.appendChild(b);


  });


  showTip('tip-msg',5000);


}


function stopMsg(){msgRunning=false;}


$('#btn-back-msg')?.addEventListener('click',()=>{SFX.click();stopMsg();view('map');});


$('#btn-msg-check')?.addEventListener('click',()=>{


  if(!msgRunning)return;


  const ok=msgBuilt.every((w,i)=>w===MSG_TARGET[i]);


  msgRunning=false;


  if(ok){


    SFX.win();


    finishPhase(8,3,[


      {ok:true,text:'Frase montada'},


      {ok:true,text:'Ordem correta'},


      {ok:true,text:'Mensagem de amor entregue (★★★)'},


    ]);


  }else{


    SFX.bad();


    $('#msg-result').textContent='Ordem errada...\nTenta de novo';


    $('#msg-result').classList.remove('hide');


    setTimeout(()=>startMsg(),1200);


  }


});





load();refreshMap();


document.body.addEventListener('pointerdown',()=>SFX.ensure(),{once:true});





/* ============================================================


   FASES 9-11 · Relâmpago (corrida) · Fogos (ritmo) · Escape da Igreja


   Carregado depois de main.js (usa G, $, view, SFX, finishPhase, ...)


   ============================================================ */


Object.assign(PHASE_NAMES,{5:'Duelo de Mamulengo',6:'Fogos de Réveillon',7:'Escape da Igreja'});


Object.assign(PHASE_PHRASE,{5:'No palco ou na vida, você é minha melhor piada.',6:'Todo ano novo começa melhor com você.',7:'Algumas portas só abrem juntos.'});


Object.assign(PHASE_PHRASE_PERFECT,{5:'Duelo perfeito. A repórter te dá o Oscar do Mamulengo.',6:'Show perfeito. O céu inteiro foi nosso.',7:'Código certo, sem dica. 15/12 a gente não esquece.'});


PACKS[5]=[{id:10,name:'MAMULENGO',file:'stickers/mamu_let.png'},{id:11,name:'MAMU LUCAS',file:'stickers/mamu_luc.png'}];PACKS[5]=[PACKS[5][0]];PACKS[6]=[{id:9,name:'PRAIA FOGOS',file:'stickers/fogos2.png'}];PACKS[7]=[{id:11,name:'MAMU LUCAS',file:'stickers/mamu_luc.png'}];ALL_STICKERS.push(PACKS[5][0],PACKS[6][0],PACKS[7][0]);


G.total=11;





const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));


function sizeCanvas(cv,reserve){


  const rect=cv.parentElement.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);


  const W=rect.width||360,H=Math.max(240,(rect.height||520)-(reserve||60));


  cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';


  const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.imageSmoothingEnabled=false;


  return {x,W,H};


}


function holdBtn(id,fn){const b=document.getElementById(id);if(b)b.addEventListener('pointerdown',e=>{e.preventDefault();fn();});}





/* ================= FASE 9 · RELÂMPAGO ================= */


const Race={running:false,raf:0};


const RIVALS=[{col:'#2f6bff',base:56,agg:.45},{col:'#ffcc00',base:59,agg:.6},{col:'#2fbf5f',base:61,agg:.75}];


function raceCar(x,cx,cy,col,num,sc){


  x.save();x.translate(Math.round(cx),Math.round(cy));x.scale(sc||1,sc||1);


  const f=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h);};


  f(-12,-14,26,40,'rgba(0,0,0,.28)');


  f(-15,-16,5,11,'#111');f(10,-16,5,11,'#111');f(-15,8,5,13,'#111');f(10,8,5,13,'#111');


  f(-8,-24,16,5,col);f(-11,-19,22,40,col);f(-6,-26,12,3,col);


  f(-11,-19,3,40,'rgba(255,255,255,.22)');


  f(-7,-10,14,9,'#bfe6ff');f(-7,-3,14,2,'#6aa0c8');


  f(-13,19,26,4,'#1a1a1a');f(-9,12,18,6,col);


  if(num){f(-2,-25,4,7,'#ffd23a');x.fillStyle='#fff';x.font='bold 7px monospace';x.textAlign='center';x.fillText(num,0,10);}


  x.restore();


}


function startRace(){


  stopRace();


  const cv=$('#race-canvas'),s=sizeCanvas(cv,60),W=s.W;


  const roadW=W*0.7;


  Object.assign(Race,{cv,x:s.x,W,H:s.H,roadW,rx:(W-roadW)/2,lw:roadW/3,S:3,running:true,over:false,cd:3.4,lastBeep:4,


    d:0,v:0,lane:1,laneX:1,boost:0,nitro:1,nf:0,crashes:0,slow:0,shake:0,finish:3000,finCount:0,spawnD:60,


    item:null,obs:[],pads:[],parts:[],toast:null,draft:false,last:performance.now(),hudT:0,msgT:0});


  Race.rivals=RIVALS.map((r,i)=>({...r,d:12-i*5,lane:[0,2,1][i],tl:[0,2,1][i],v:0,t:Math.random(),slow:0,bump:0,fin:0,mt:9+i*5}));


  $('#race-msg').classList.add('hide');$('#race-hud').textContent='1º';


  showTip('tip-race',5500);


  Race.raf=requestAnimationFrame(raceTick);


}


function stopRace(){Race.running=false;cancelAnimationFrame(Race.raf);}


function raceMove(d){if(!Race.running||Race.over||Race.cd>0)return;const n=clamp(Race.lane+d,0,2);if(n!==Race.lane){Race.lane=n;SFX.tone(420,.05,'square',.03);for(let i=0;i<6;i++)Race.parts.push({x:Race.rx+Race.lw*(Race.laneX+.5),y:Race.H-70,vx:(Math.random()-.5)*60,vy:20+Math.random()*30,l:.4,c:'#ccc'});}}


const RACE_ITEM={missile:'MÍSSIL',oil:'ÓLEO',nitro:'TURBO'};


function raceItem(){


  const R=Race;if(!R.running||R.over||R.cd>0||!R.item)return;


  if(R.item==='missile'){const t=R.rivals.filter(r=>r.d>R.d&&!r.fin).sort((a,b)=>a.d-b.d)[0];if(!t){R.toast={t:'SEM ALVO À FRENTE',l:.8};return;}t.slow=2.4;t.v*=.3;R.toast={t:'ACERTOU O '+['AZUL','AMARELO','VERDE'][R.rivals.indexOf(t)]+'!',l:.9};SFX.tone(700,.25,'sawtooth',.05,150);}


  else if(R.item==='oil'){R.obs.push({d:R.d-9,lane:Math.round(R.laneX),type:'oil',hit:true,mine:true});R.toast={t:'ÓLEO NA PISTA!',l:.8};SFX.tone(200,.2,'square',.04);}


  else{R.boost=Math.max(R.boost,2.6);R.toast={t:'TURBO!',l:.8};SFX.tone(300,.5,'sawtooth',.05,900);}


  R.item=null;


}


function raceBoost(){const R=Race;if(!R.running||R.over||R.cd>0||R.nitro<=0||R.boost>0)return;R.nitro--;R.boost=1.6;SFX.tone(300,.5,'sawtooth',.05,900);R.toast={t:'NITRO!',l:.8};}


function raceTick(now){


  const R=Race;if(!R.running)return;


  const dt=Math.min(.05,(now-R.last)/1000);R.last=now;raceUpdate(dt);raceDraw();R.raf=requestAnimationFrame(raceTick);


}


function raceUpdate(dt){


  const R=Race;


  R.parts.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;});R.parts=R.parts.filter(p=>p.l>0);


  if(R.toast){R.toast.l-=dt;if(R.toast.l<=0)R.toast=null;}


  R.shake=Math.max(0,R.shake-dt);


  if(R.cd>0){


    R.cd-=dt;const n=Math.ceil(R.cd);if(n<R.lastBeep&&n>=0&&n<=3){R.lastBeep=n;SFX.tone(n?440:880,.18,'square',.06);}


    if(R.cd<=0){R.toast={t:'VAI!',l:.9};}


    return;


  }


  const S=R.S;


  R.boost=Math.max(0,R.boost-dt);R.slow=Math.max(0,R.slow-dt);


  // vácuo: colado atrás de um rival na mesma faixa


  R.draft=R.rivals.some(r=>{const g=r.d-R.d;return g>6&&g<30&&Math.abs(r.lane-R.laneX)<.6;});


  if(R.draft){R.nf+=dt*.4;if(R.nf>=1){R.nf=0;if(R.nitro<3){R.nitro++;SFX.ok();R.toast={t:'+NITRO (vácuo)',l:.9};}}}


  let target=62+(R.boost>0?46:0)+(R.draft?9:0);if(R.slow>0)target*=.55;


  R.v+=(target-R.v)*Math.min(1,dt*3);R.d+=R.v*dt;


  R.laneX+=(R.lane-R.laneX)*Math.min(1,dt*11);


  // spawn de obstáculos (aperta com o progresso, nunca fecha as 3 faixas)


  while(R.spawnD<R.d+160&&R.spawnD<R.finish-40){


    const lane=Math.floor(Math.random()*3),prog=R.d/R.finish;


    R.obs.push({d:R.spawnD,lane,type:Math.random()<.5?'cone':'oil',hit:false});


    if(prog>.4&&Math.random()<.35)R.obs.push({d:R.spawnD+6,lane:(lane+1+Math.floor(Math.random()*2))%3,type:'cone',hit:false});


    if(Math.random()<.28)R.pads.push({d:R.spawnD+14,lane:Math.floor(Math.random()*3),got:false});


    R.spawnD+=30+Math.random()*28-prog*10;


  }


  R.obs.forEach(o=>{


    if(!o.hit&&Math.abs(o.d-R.d)<5&&Math.abs(o.lane-R.laneX)<.55){


      o.hit=true;R.crashes++;R.shake=.3;SFX.bad();


      if(o.type==='cone'){R.v*=.5;R.toast={t:'BATEU!',l:.8};}else{R.slow=.9;R.toast={t:'ÓLEO!',l:.8};}


    }


  });


  R.pads.forEach(p=>{if(!p.got&&Math.abs(p.d-R.d)<5&&Math.abs(p.lane-R.laneX)<.6){p.got=true;SFX.ok();if(!R.item){R.item=['missile','missile','oil','nitro'][Math.floor(Math.random()*4)];R.toast={t:'ITEM: '+RACE_ITEM[R.item],l:.9};}else{if(R.nitro<3)R.nitro++;R.toast={t:'+NITRO',l:.8};}}});


  R.obs=R.obs.filter(o=>o.d>R.d-40);R.pads=R.pads.filter(p=>p.d>R.d-40);


  // rivais com IA: bloqueiam, desviam de obstáculos e ajustam ritmo


  R.rivals.forEach(r=>{


    r.t-=dt;


    if(r.t<=0){


      r.t=.6+Math.random()*.6;let want=r.tl;const gap=r.d-R.d;


      if(gap>0&&gap<45&&Math.abs(R.laneX-r.tl)<1.5&&Math.random()<r.agg)want=Math.round(R.laneX);


      else if(Math.random()<.2)want=Math.floor(Math.random()*3);


      const ahead=R.obs.filter(o=>(!o.hit||o.mine)&&o.d>r.d&&o.d<r.d+38);


      if(ahead.some(o=>o.lane===want)){const free=[0,1,2].filter(l=>!ahead.some(o=>o.lane===l));if(free.length)want=free.reduce((a,b)=>Math.abs(b-r.lane)<Math.abs(a-r.lane)?b:a);}


      r.tl=want;


    }


    r.lane+=(r.tl-r.lane)*Math.min(1,dt*5);


    let tg=r.base;const g2=r.d-R.d;if(g2<-40)tg+=8;else if(g2>70)tg-=10;


    R.obs.forEach(o=>{if(Math.abs(o.d-r.d)<4&&Math.abs(o.lane-r.lane)<.5)r.slow=.6;});


    if(r.slow>0){r.slow-=dt;tg*=.6;}


    r.v+=(tg-r.v)*Math.min(1,dt*2);r.d+=r.v*dt;


    if(!r.fin&&r.d>=R.finish)r.fin=++R.finCount;


    r.bump=Math.max(0,r.bump-dt);r.mt-=dt;


    if(r.mt<=0&&R.d>200){const gp=r.d-R.d;if(gp<0&&gp>-70&&Math.abs(r.lane-R.laneX)<.8){r.mt=11+Math.random()*7;R.slow=1;R.v*=.55;R.shake=.3;SFX.bad();R.toast={t:'MÍSSIL DO '+['AZUL','AMARELO','VERDE'][R.rivals.indexOf(r)]+'!',l:1};}else r.mt=1.5;}


    if(Math.abs(r.d-R.d)<9&&Math.abs(r.lane-R.laneX)<.55&&r.bump<=0){


      r.bump=.6;R.crashes++;R.v*=.65;R.shake=.25;SFX.bad();R.toast={t:'BATIDA!',l:.7};


      R.lane=clamp(R.lane+(R.laneX<r.lane?-1:1),0,2);


    }


  });


  if(R.boost>0)for(let i=0;i<2;i++)R.parts.push({x:R.rx+R.lw*(R.laneX+.5)+(Math.random()-.5)*8,y:R.H-62,vx:(Math.random()-.5)*30,vy:60+Math.random()*60,l:.35,c:Math.random()<.5?'#ff8c42':'#ffd23a'});


  R.hudT-=dt;if(R.hudT<=0){R.hudT=.15;const pos=1+R.rivals.filter(r=>r.d>R.d).length;$('#race-hud').textContent=pos+'º · '+'●'.repeat(R.nitro)+'○'.repeat(3-R.nitro)+(R.item?' ['+RACE_ITEM[R.item]+']':'');}


  if(R.d>=R.finish&&!R.over){


    R.over=true;const rank=1+R.rivals.filter(r=>r.fin).length,crashes=R.crashes;SFX.win();


    R.toast={t:rank+'º LUGAR!',l:2};


    setTimeout(()=>{if(!R.running)return;stopRace();const st=rank===1?(crashes<=2?3:2):1;


      finishPhase(2,st,[{ok:true,text:'Cruzou a linha de chegada'},{ok:rank===1,text:'1º lugar (chegou em '+rank+'º)'},{ok:rank===1&&crashes<=2,text:'No máximo 2 batidas ('+crashes+') ★★★'}]);},1600);


  }


  if(R.over){R.v+=(40-R.v)*dt;R.d+=R.v*dt*.5;}


}


function raceDraw(){


  const R=Race,x=R.x,W=R.W,H=R.H,S=R.S,py=H-90,rx=R.rx,rw=R.roadW,lw=R.lw,off=(R.d*S);


  x.save();if(R.shake>0)x.translate((Math.random()-.5)*6,(Math.random()-.5)*6);


  x.fillStyle='#2b6e2f';x.fillRect(-10,-10,W+20,H+20);


  for(let j=-2;j<H/32+2;j++){x.fillStyle='#31793a';x.fillRect(-10,j*32+(off%32),W+20,16);}


  x.fillStyle='#3a3a44';x.fillRect(rx,-10,rw,H+20);


  const idx=Math.floor(off/16);


  for(let j=-2;j<H/16+3;j++){const y=j*16+(off%16);x.fillStyle=(((j-idx)%2)+2)%2?'#d33':'#eee';x.fillRect(rx-6,y,6,16);x.fillRect(rx+rw,y,6,16);}


  x.fillStyle='rgba(255,255,255,.55)';


  for(let i=1;i<3;i++)for(let j=-2;j<H/40+2;j++)x.fillRect(rx+lw*i-1,j*40+(off%40),3,20);


  // cenário: árvores, arquibancada e placa Rust-eze


  for(let j=-2;j<H/70+2;j++){


    const y=j*70+(off%70),k=j-Math.floor(off/70);


    const side=(xx,sg)=>{


      const t=((k*7+sg*3)%5+5)%5;


      if(t===0&&sg>0){x.fillStyle='#5a3a20';x.fillRect(xx-14,y-6,30,14);x.fillStyle='#e0b020';x.fillRect(xx-12,y-4,26,10);x.fillStyle='#222';x.font='bold 6px monospace';x.textAlign='center';x.fillText('RUST-EZE',xx+1,y+4);}


      else if(t===1||t===3){x.fillStyle='#5a3a20';x.fillRect(xx-2,y,5,10);x.fillStyle='#1f5a26';x.fillRect(xx-9,y-12,19,15);x.fillStyle='#2f8a38';x.fillRect(xx-6,y-15,13,9);}


      else if(t===2){x.fillStyle='#8a8a96';x.fillRect(xx-12,y-8,26,18);for(let c=0;c<8;c++){x.fillStyle=['#ff6b9d','#ffd23a','#5dd3ff','#fff'][c%4];x.fillRect(xx-10+c*3,y-5+(c%2)*6,2,3);}}


    };


    side(rx-26,-1);side(rx+rw+26,1);


  }


  // linha de chegada


  const fy=py-(R.finish-R.d)*S;


  if(fy>-30&&fy<H+10){for(let c=0;c<14;c++)for(let rr=0;rr<2;rr++){x.fillStyle=(c+rr)%2?'#fff':'#111';x.fillRect(rx+c*rw/14,fy-rr*8,rw/14+1,8);}


    x.fillStyle='#222';x.fillRect(rx-8,fy-40,8,40);x.fillRect(rx+rw,fy-40,8,40);x.fillStyle='#d33';x.fillRect(rx-8,fy-44,rw+16,10);x.fillStyle='#fff';x.font='bold 8px monospace';x.textAlign='center';x.fillText('CHEGADA',W/2,fy-36);}


  const lx=l=>rx+lw*(l+.5);


  R.pads.forEach(p=>{if(p.got)return;const y=py-(p.d-R.d)*S;if(y<-20||y>H+20)return;x.fillStyle='#4a2a8a';x.fillRect(lx(p.lane)-12,y-12,24,24);x.fillStyle='#b88cff';x.fillRect(lx(p.lane)-9,y-9,18,18);x.fillStyle='#fff';x.font='bold 14px monospace';x.textAlign='center';x.fillText('?',lx(p.lane),y+5);});


  R.obs.forEach(o=>{const y=py-(o.d-R.d)*S;if(y<-20||y>H+20)return;const cx=lx(o.lane);


    if(o.type==='cone'){x.fillStyle=o.hit?'#a05020':'#ff7a1a';x.fillRect(cx-6,y-8,12,16);x.fillStyle='#fff';x.fillRect(cx-5,y-3,10,3);x.fillStyle='#d05a10';x.fillRect(cx-9,y+6,18,3);}


    else{x.fillStyle='#14141c';x.fillRect(cx-14,y-8,28,16);x.fillRect(cx-10,y-11,20,22);x.fillStyle='rgba(120,100,200,.5)';x.fillRect(cx-6,y-4,6,3);}


  });


  const list=R.rivals.map(r=>({y:py-(r.d-R.d)*S,cx:lx(r.lane),c:r.col,n:'',p:0}));


  list.push({y:py,cx:lx(R.laneX),c:'#e8212b',n:'95',p:1});


  list.sort((a,b)=>a.y-b.y).forEach(c=>{if(c.y>-40&&c.y<H+40)raceCar(x,c.cx,c.y,c.c,c.n,1);});


  R.parts.forEach(p=>{x.fillStyle=p.c;x.globalAlpha=clamp(p.l*3,0,1);x.fillRect(Math.round(p.x),Math.round(p.y),4,4);});x.globalAlpha=1;


  if(R.boost>0){x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<10;i++){const sx=((i*53+off*3)%W);x.fillRect(sx,(i*97+off*6)%H,2,26);}}


  // mini-mapa de progresso


  x.fillStyle='rgba(0,0,0,.5)';x.fillRect(W-14,10,8,H-120);


  const mark=(d,c)=>{x.fillStyle=c;x.fillRect(W-16,10+(H-120)*(1-clamp(d/R.finish,0,1))-3,12,6);};


  R.rivals.forEach(r=>mark(r.d,r.col));mark(R.d,'#e8212b');


  x.restore();


  x.textAlign='center';


  if(R.cd>0){x.fillStyle='#ffd23a';x.font='bold 56px monospace';x.fillText(Math.ceil(R.cd)>3?'':String(Math.ceil(R.cd)),W/2,H/2);}


  if(R.toast){x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=4;x.font='bold 18px monospace';x.strokeText(R.toast.t,W/2,H/2-30);x.fillText(R.toast.t,W/2,H/2-30);}


  if(R.draft){x.fillStyle='#7be0ff';x.font='bold 10px monospace';x.fillText('VÁCUO',W/2,py+44);}


}


$('#btn-back-race')?.addEventListener('click',()=>{SFX.click();stopRace();view('map');});


holdBtn('btn-race-left',()=>raceMove(-1));holdBtn('btn-race-right',()=>raceMove(1));holdBtn('btn-race-boost',raceBoost);holdBtn('btn-race-item',raceItem);





/* ================= FASE 10 · FOGOS DE RÉVEILLON ================= */


const Fg={running:false,raf:0};


const FG_COL=['#ff6b9d','#ff8c42','#5dd3ff','#ffd700'],FG_NOTE=[523,659,784,988],FG_BPM=84,FG_AP=2;


const FG_PAT={A:[0,-1,1,-1,2,-1,3,-1],B:[0,1,-1,2,3,-1,2,1],C:[0,-1,2,1,-1,3,1,-1],D:[1,2,3,2,0,1,2,3],E:[[0,3],-1,1,-1,[0,3],-1,2,-1]};


function fgChart(){const n=[],st=60/FG_BPM/2;let k=0;for(const ch of 'AABCBCDBEDED'){FG_PAT[ch].forEach(v=>{if(v!==-1)[].concat(v).forEach(l=>n.push({t:3+k*st,lane:l,hit:0}));k++;});}return n;}


function startFogos(){


  stopFogos();


  const cv=$('#fogos-canvas'),s=sizeCanvas(cv,60);


  const notes=fgChart();


  Object.assign(Fg,{cv,x:s.x,W:s.W,H:s.H,running:true,over:false,notes,T0:performance.now(),T:-1,combo:0,maxCombo:0,pts:0,miss:0,


    gauge:0,power:0,shells:[],parts:[],press:[0,0,0,0],label:null,nb:0,stars:Array.from({length:50},()=>[Math.random(),Math.random()*.55,Math.random()*6]),last:performance.now(),finT:0,volT:0,hudT:0});


  $('#fogos-msg').classList.add('hide');$('#fg-hud').textContent='0%';showTip('tip-fogos',6000);


  Fg.raf=requestAnimationFrame(fgTick);


}


function stopFogos(){Fg.running=false;cancelAnimationFrame(Fg.raf);}


function fgLaunch(l,big,combo){


  const F=Fg,lx=F.W*(l+.5)/4,ty=F.H*(.12+Math.random()*.3);


  F.shells.push({x:lx,y:F.H-60,ty,vy:-(F.H*.9),col:FG_COL[l],big,n:Math.min(70,22+Math.floor(combo/2)*3+(big?10:0))});


}


function fgBurst(sh){


  const F=Fg;


  for(let i=0;i<sh.n;i++){const a=i/sh.n*Math.PI*2+Math.random()*.2,sp=(sh.big?90:60)*(.5+Math.random()*.7);


    F.parts.push({x:sh.x,y:sh.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:1.1+Math.random()*.5,c:Math.random()<.25?'#fff':sh.col,g:1});}


  F.parts.push({x:sh.x,y:sh.y,vx:0,vy:-4,l:2.2,c:'smoke',g:0,r:sh.big?26:18});


  SFX.tone(sh.big?160:220,.12,'sawtooth',.03,60);


}


function fgPress(l){


  const F=Fg;if(!F.running||F.over)return;


  const T=(performance.now()-F.T0)/1000;let best=null;


  F.notes.forEach(n=>{if(!n.hit&&n.lane===l&&Math.abs(n.t-T)<=.15&&(!best||Math.abs(n.t-T)<Math.abs(best.t-T)))best=n;});


  F.press[l]=.14;


  if(best){const d=Math.abs(best.t-T);best.hit=(d<=.065||F.power>0)?2:1;F.gauge=Math.min(1,F.gauge+(best.hit===2?.055:.03));F.pts+=best.hit===2?1:.7;F.combo++;F.maxCombo=Math.max(F.maxCombo,F.combo);


    F.label={t:best.hit===2?'PERFEITO!':'BOM',l:.5,c:best.hit===2?'#ffd700':'#7be0ff'};


    SFX.tone(FG_NOTE[l],.2,'triangle',.07);fgLaunch(l,best.hit===2,F.combo);


  }else SFX.tone(140,.04,'square',.02);


}


function fgPower(){const F=Fg;if(!F.running||F.over||F.power>0||F.gauge<1)return;F.power=8;F.gauge=0;SFX.win();F.label={t:'SHOW!',l:1,c:'#fff'};}


$('#fogos-canvas')?.addEventListener('pointerdown',fgPower);


function fgTick(now){


  const F=Fg;if(!F.running)return;


  const dt=Math.min(.05,(now-F.last)/1000);F.last=now;F.T=(now-F.T0)/1000;fgUpdate(dt);fgDraw();F.raf=requestAnimationFrame(fgTick);


}


function fgUpdate(dt){


  const F=Fg,T=F.T,beat=60/FG_BPM;


  while(T>=F.nb*beat){const b=F.nb++;SFX.tone(b%2?90:62,.14,'sine',.07,45);if(b%4===2)SFX.tone(1800,.03,'square',.012);}


  F.notes.forEach(n=>{if(!n.hit&&T>n.t+.15){n.hit=-1;F.miss++;F.combo=0;F.gauge=Math.max(0,F.gauge-.12);SFX.tone(110,.06,'sawtooth',.02);}});


  F.press=F.press.map(v=>Math.max(0,v-dt));


  if(F.power>0){F.power-=dt;F.volT-=dt;if(F.volT<=0&&!F.over){F.volT=.22;fgLaunch(Math.floor(Math.random()*4),true,30);}}if(F.label){F.label.l-=dt;if(F.label.l<=0)F.label=null;}


  F.shells.forEach(s=>{s.y+=s.vy*dt;if(s.y<=s.ty&&!s.done){s.done=true;fgBurst(s);}});F.shells=F.shells.filter(s=>!s.done);


  F.parts.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g)p.vy+=70*dt;p.vx*=p.g?.985:1;p.l-=dt;});F.parts=F.parts.filter(p=>p.l>0);


  const last=F.notes[F.notes.length-1].t;


  F.hudT-=dt;if(F.hudT<=0){F.hudT=.3;$('#fg-hud').textContent=Math.round(clamp(T/(last+1),0,1)*100)+'%';}


  if(T>last+1.2&&!F.over){F.over=true;F.finT=0;}


  if(F.over){


    F.finT+=dt;F.volT-=dt;


    if(F.volT<=0&&F.finT<3.6){F.volT=.12;fgLaunch(Math.floor(Math.random()*4),true,40);}


    if(F.finT>4.2&&F.running){


      stopFogos();const acc=F.pts/F.notes.length,pct=Math.round(acc*100);


      if(acc<.4){const m=$('#fogos-msg');m.textContent='O show não pegou fogo ('+pct+'%)...\nToque para tentar de novo';m.classList.remove('hide');m.onclick=()=>{m.onclick=null;startFogos();};SFX.bad();return;}


      const st=acc>=.9?3:acc>=.75?2:1;


      finishPhase(6,st,[{ok:true,text:'Show completo ('+pct+'% de precisão)'},{ok:acc>=.75,text:'Precisão 75%+'},{ok:acc>=.9,text:'Precisão 90%+ ★★★ (combo máx. '+F.maxCombo+')'}]);


    }


  }


}


function fgCouple(x,cx,by){


  const f=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(cx+a,by+b,w,h);};


  f(-18,-44,12,12,'#6a4a30');f(-18,-33,12,22,'#f5ead0');f(-17,-11,4,12,'#222');f(-11,-11,4,12,'#222');


  f(5,-46,14,28,'#140c10');f(7,-44,10,12,'#c89a78');f(7,-32,10,22,'#fff');f(5,-12,14,12,'#fff');


  f(-8,-34,16,5,'#f5ead0');f(-6,-40,12,3,'#c89a78');


}


function fgDraw(){


  const F=Fg,x=F.x,W=F.W,H=F.H,T=F.T,hitY=H-60,hz=H*.52;


  const g=x.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#05030c');g.addColorStop(1,'#1a1030');x.fillStyle=g;x.fillRect(0,0,W,hz);


  F.stars.forEach(s=>{x.fillStyle=((T*2+s[2])%3)<2.5?'#fff':'#789';x.fillRect(s[0]*W,s[1]*H,2,2);});


  x.fillStyle='#0c1630';x.fillRect(0,hz,W,H*.14);


  for(let i=0;i<14;i++){x.fillStyle='rgba(255,140,66,.18)';x.fillRect(W*.2+((i*37+T*20)%(W*.6)),hz+4+(i%5)*6,10+(i%3)*6,2);}


  x.fillStyle='#2a1f1a';x.fillRect(0,hz+H*.14,W,H);


  F.parts.forEach(p=>{


    if(p.c==='smoke'){x.fillStyle='rgba(255,120,160,'+(.16*clamp(p.l/2.2,0,1))+')';x.beginPath();x.arc(p.x,p.y,p.r+(2.2-p.l)*14,0,6.3);x.fill();}


    else{x.globalAlpha=clamp(p.l*1.5,0,1);x.fillStyle=p.c;x.fillRect(Math.round(p.x),Math.round(p.y),3,3);}


  });x.globalAlpha=1;


  F.shells.forEach(s=>{x.fillStyle='#fff';x.fillRect(s.x-1,s.y,3,8);x.fillStyle=s.col;x.fillRect(s.x-1,s.y+8,3,10);});


  // trilhas e anéis de acerto


  for(let l=0;l<4;l++){


    const cx=W*(l+.5)/4,w=W/4;


    x.fillStyle='rgba(255,255,255,.04)';x.fillRect(l*w+4,0,w-8,H);


    x.strokeStyle=FG_COL[l];x.lineWidth=3;x.globalAlpha=F.press[l]>0?1:.55;x.beginPath();x.arc(cx,hitY,17+(F.press[l]>0?3:0),0,6.3);x.stroke();x.globalAlpha=1;


    x.fillStyle='#3a3a46';x.fillRect(cx-6,H-44,12,28);x.fillStyle=FG_COL[l];x.fillRect(cx-6,H-44,12,4);


  }


  F.notes.forEach(n=>{


    if(n.hit>0)return;const dt=n.t-T;if(dt>FG_AP||dt<-.25)return;


    const y=hitY-dt/FG_AP*(hitY+20),cx=W*(n.lane+.5)/4;


    x.globalAlpha=n.hit<0?.3:1;x.fillStyle='rgba(255,255,255,.15)';x.beginPath();x.arc(cx,y,17,0,6.3);x.fill();


    x.fillStyle=FG_COL[n.lane];x.fillRect(cx-9,y-9,18,18);x.fillStyle='#fff';x.fillRect(cx-4,y-4,8,8);x.globalAlpha=1;


  });


  x.textAlign='center';


  x.fillStyle='rgba(0,0,0,.5)';x.fillRect(W*.2,34,W*.6,8);x.fillStyle=F.power>0?'#fff':'#ffd23a';x.fillRect(W*.2,34,W*.6*(F.power>0?F.power/8:F.gauge),8);


  if(F.power>0){x.fillStyle='rgba(255,100,160,'+(.08+.05*Math.sin(T*12))+')';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='bold 10px monospace';x.fillText('MODO SHOW · TUDO PERFEITO',W/2,56);}


  else if(F.gauge>=1){x.fillStyle='#ffd23a';x.font='bold 11px monospace';x.fillText('TOQUE NA TELA (ou ESPAÇO): SHOW!',W/2,58);}


  if(F.combo>=3){x.fillStyle='#fff';x.font='bold 14px monospace';x.fillText(F.combo+' COMBO',W/2,24);}


  if(F.label){x.fillStyle=F.label.c;x.font='bold 13px monospace';x.fillText(F.label.t,W/2,hitY-34);}


  if(T<2.6&&T>-5){x.fillStyle='#ffd23a';x.font='bold 14px monospace';x.fillText(T<1?'PREPARAR...':'VAI!',W/2,H*.4);}


  if(F.over){


    fgCouple(x,W/2,H-12);


    const a=clamp(F.finT/1.2,0,1);x.globalAlpha=a;x.fillStyle='#ffd23a';x.font='bold 16px monospace';x.fillText('2 ANOS',W/2,H*.3);x.fillStyle='#ff6b9d';x.font='bold 11px monospace';x.fillText('15/12 · Lucas & Letícia',W/2,H*.3+20);x.globalAlpha=1;


  }


}


$('#btn-back-fogos')?.addEventListener('click',()=>{SFX.click();stopFogos();view('map');});


for(let i=0;i<4;i++)holdBtn('btn-fg-'+i,()=>fgPress(i));





/* ================= FASE 11 · ESCAPE DA IGREJA ================= */


const Ig={running:false,timer:0};


const IG_ICON={


  chave:bake(16,16,c=>{r(c,2,2,5,5,'#ffd700');r(c,3,3,3,3,'#1a1020');r(c,7,4,8,2,'#ffd700');r(c,12,6,2,3,'#ffd700');r(c,10,6,2,2,'#ffd700');},3),


  fosforo:bake(16,16,c=>{r(c,2,6,12,8,'#9a3030');r(c,3,7,10,6,'#d85050');r(c,4,2,2,5,'#d0a050');r(c,4,1,2,2,'#ff6030');r(c,8,3,2,4,'#d0a050');r(c,8,2,2,2,'#ff6030');},3)


};


const IG_HOT={chest:[50,70,28,14],cande:[8,62,34,46],quadro:[6,24,32,28],janela:[44,6,40,42],armario:[94,46,28,56],banco:[0,112,128,30]};


function igHit(lx,ly){for(const k of ['chest','cande','quadro','janela','armario','banco']){const [a,b,w,h]=IG_HOT[k];if(lx>=a&&lx<=a+w&&ly>=b&&ly<=b+h)return k;}return null;}


function startIgreja(){


  stopIgreja();


  Object.assign(Ig,{running:true,t0:performance.now(),hints:0,wrong:0,has:{},lit:false,cab:false,open:false,seen15:false,idle:0,spark:0});


  $('#ig-ovl').classList.add('hide');igMsg('Você está trancada(o) na igreja. Toque nas coisas ao redor.');igInv();showTip('tip-igreja',6000);


  Ig.timer=setInterval(()=>{if(!Ig.running)return;$('#ig-hud').textContent=Math.floor((performance.now()-Ig.t0)/1000)+'s';Ig.idle++;Ig.spark=Ig.idle>=25?1:0;igDraw();},500);


  igDraw();


}


function stopIgreja(){Ig.running=false;clearInterval(Ig.timer);}


function igMsg(t){$('#ig-msg').textContent=t;}


function igInv(){const b=$('#ig-inv');b.innerHTML='';Object.keys(Ig.has).forEach(k=>{if(Ig.has[k]&&IG_ICON[k]){const i=document.createElement('img');i.src=IG_ICON[k];i.className='ig-item';b.appendChild(i);}});if(!b.children.length)b.innerHTML='<span class="ig-empty">inventário vazio</span>';}


function igAct(k){


  const I=Ig;I.idle=0;I.spark=0;SFX.click();


  if(k==='banco'){if(!I.has.chave&&!I.cab){I.has.chave=true;igMsg('Sob o banco, uma chavinha dourada brilha.');SFX.ok();}else igMsg('Só bancos de madeira. Nada mais aqui.');}


  else if(k==='armario'){


    if(I.cab)igMsg('O armário está vazio agora.');


    else if(I.has.chave){I.cab=true;I.has.chave=false;I.has.fosforo=true;igMsg('A chavinha abriu! Dentro: uma caixa de fósforos.');SFX.ok();}


    else igMsg('Trancado. A fechadura é pequena.');


  }


  else if(k==='cande'){


    if(I.lit)igMsg('Doze chamas dançando no candelabro. Doze.');


    else if(I.has.fosforo){I.lit=true;I.has.fosforo=false;igMsg('As velas acendem uma a uma… doze chamas. DOZE.');SFX.win();}


    else igMsg('Velas apagadas, dá pra ver pouco. Falta fogo.');


  }


  else if(k==='quadro'){I.seen15=true;igMsg('Quadro de cânticos: "Hoje é dia 15." Hmm, o dia…');}


  else if(k==='janela')igMsg('O vitral pinta o chão de cores. Lindo, mas não ajuda em nada.');


  else if(k==='chest'){if(I.open)igReveal();else igCode();}


  igInv();igDraw();


}


function igHint(){


  const I=Ig;I.hints++;I.idle=0;


  igMsg(!I.has.chave&&!I.cab?'Dica: procure algo escondido nos bancos.':I.has.chave?'Dica: o armário da direita tem uma fechadura pequena.':I.cab&&!I.lit?'Dica: tem algo para acender o candelabro.':!I.seen15||!I.lit?'Dica: leia o quadro e conte as chamas. Dia e mês.':'Dica: dia e depois mês. Abra o baú no altar.');


  SFX.click();


}


function igCode(){


  const o=$('#ig-ovl');let d=[0,0,0,0];


  const render=()=>{o.innerHTML='<div class="ig-code"><b>CÓDIGO DO BAÚ</b><div class="ig-digits">'+d.map((v,i)=>'<div class="ig-d"><button data-i="'+i+'" data-s="1">▲</button><span>'+v+'</span><button data-i="'+i+'" data-s="-1">▼</button></div>').join('')+'</div><div><button class="btn sm" id="ig-ok">ABRIR</button> <button class="btn sm" id="ig-cancel">VOLTAR</button></div></div>';};


  render();o.classList.remove('hide');


  o.onclick=e=>{


    const t=e.target;if(t.dataset&&t.dataset.s){const i=+t.dataset.i;d[i]=(d[i]+ +t.dataset.s+10)%10;SFX.click();render();}


    else if(t.id==='ig-cancel'){o.classList.add('hide');}


    else if(t.id==='ig-ok'){


      if(d.join('')==='1512'){Ig.open=true;o.classList.add('hide');SFX.win();igMsg('Clique! O baú abriu.');igDraw();setTimeout(igReveal,500);}


      else{Ig.wrong++;SFX.bad();o.classList.add('hide');igMsg('Código errado. O baú nem se mexe.');}


    }


  };


}


function igReveal(){


  const o=$('#ig-ovl');


  o.innerHTML='<div class="ig-code"><img id="ig-photo" class="sv-img" style="width:min(80vw,60vh*.75,420px)" alt=""><b>Dois anos de nós.\nQue venham mais.</b><button class="btn sm" id="ig-go">CONTINUAR</button></div>';


  o.classList.remove('hide');


  pixelate('stickers/igreja.png',u=>{const im=document.getElementById('ig-photo');if(im)im.src=u;});


  o.onclick=e=>{if(e.target.id==='ig-go'){o.onclick=null;o.classList.add('hide');igFinish();}};


}


function igFinish(){


  if(!Ig.running)return;stopIgreja();


  const sec=Math.floor((performance.now()-Ig.t0)/1000),perfect=Ig.hints===0&&Ig.wrong<=1&&sec<=90,st=perfect?3:(sec<=120?2:1);


  finishPhase(7,st,[{ok:true,text:'Baú aberto'},{ok:sec<=120,text:'Em até 120s ('+sec+'s)'},{ok:perfect,text:'Sem dicas, até 1 erro e 90s ★★★'}]);


}


function igDrawNave(){


  const cv=$('#igreja-canvas'),x=cv.getContext('2d'),I=Ig;x.imageSmoothingEnabled=false;


  const f=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h);};


  f(0,0,128,100,'#e6d8b8');f(0,0,128,6,'#b89a68');f(0,92,128,8,'#a88a58');


  for(let j=0;j<8;j++)for(let i=0;i<10;i++)f(i*13,100+j*8,13,8,(i+j)%2?'#8a5a3a':'#6e4528');


  // vitral


  f(44,6,40,42,'#2a2040');for(let j=0;j<5;j++)for(let i=0;i<4;i++)f(46+i*9,8+j*8,8,7,['#ff6b9d','#5dd3ff','#ffd700','#7be0a0','#c07bff'][(i*2+j)%5]);


  f(44,6,40,2,'#2a2040');f(62,6,4,42,'#2a2040');


  // cruz e altar


  f(62,48,4,24,'#6a4528');f(56,54,16,4,'#6a4528');


  f(34,84,60,18,'#cfc0a0');f(34,84,60,3,'#fff');f(34,98,60,4,'#e0b020');


  // baú


  f(50,72,28,12,'#7a4a20');f(50,72,28,3,'#9a6a30');f(62,76,4,6,'#ffd700');


  if(I.open){f(50,66,28,6,'#9a6a30');f(52,74,24,8,'#2a1810');f(60,70,8,6,'#ffd0e0');}


  // quadro de cânticos


  f(6,24,32,28,'#2a2018');f(8,26,28,24,'#1f4a34');x.fillStyle='#fff';x.font='6px monospace';x.textAlign='center';x.fillText('CANT.',22,36);x.fillText('DIA 15',22,46);


  // candelabro


  f(22,86,4,22,'#8a6a30');f(14,104,20,4,'#8a6a30');f(10,80,28,4,'#8a6a30');


  for(let i=0;i<12;i++){const cx=11+(i%4)*7,cy=64+Math.floor(i/4)*5;f(cx,cy,3,5,'#f4ecd8');if(I.lit){f(cx,cy-3,3,3,'#ffd030');f(cx+1,cy-4,1,1,'#ff8030');}}


  if(I.lit){x.fillStyle='rgba(255,200,80,.15)';x.fillRect(0,40,128,70);}


  // armário


  f(94,46,28,56,'#6a4528');f(96,48,11,52,I.cab?'#1a1008':'#8a5a30');f(109,48,11,52,I.cab?'#1a1008':'#8a5a30');f(106,70,3,6,I.cab?'#444':'#ffd700');


  if(I.cab){f(96,48,4,52,'#8a5a30');f(116,48,4,52,'#8a5a30');}


  // bancos


  f(0,114,128,5,'#a07040');f(0,119,128,12,'#7a5030');f(0,138,128,5,'#a07040');f(0,143,128,14,'#6a4428');


  // brilho de dica (ociosidade)


  if(I.spark){const t=Math.floor(performance.now()/400)%2;if(t){x.fillStyle='#fff';const k=!I.has.chave&&!I.cab?IG_HOT.banco:I.has.chave?IG_HOT.armario:I.cab&&!I.lit?IG_HOT.cande:IG_HOT.chest;x.fillRect(k[0]+k[2]/2,k[1]+k[3]/2,3,3);x.fillRect(k[0]+k[2]/2-2,k[1]+k[3]/2+1,7,1);}}


}


$('#igreja-canvas')?.addEventListener('pointerdown',e=>{


  if(!Ig.running)return;const rc=e.currentTarget.getBoundingClientRect();


  const k=igHit((e.clientX-rc.left)/rc.width*128,(e.clientY-rc.top)/rc.height*160);if(k)igAct(k);else{Ig.idle=0;igMsg('Nada de especial aí.');}


});


$('#btn-ig-hint')?.addEventListener('click',()=>{if(Ig.running)igHint();});


$('#btn-back-igreja')?.addEventListener('click',()=>{SFX.click();stopIgreja();view('map');});





/* ===== IGREJA v2: nave + sacristia, 2 códigos, 3 chaves ===== */


IG_ICON.chaveSac=bake(16,16,c=>{r(c,2,2,5,5,'#b8c4d8');r(c,3,3,3,3,'#1a1020');r(c,7,4,8,2,'#b8c4d8');r(c,12,6,2,3,'#b8c4d8');},3);


IG_ICON.chaveG=bake(16,16,c=>{r(c,1,1,6,6,'#ff8c42');r(c,2,2,4,4,'#1a1020');r(c,6,3,9,3,'#ff8c42');r(c,10,6,2,4,'#ff8c42');r(c,13,6,2,3,'#ff8c42');},3);


const IG_SAC={sinos:[10,8,40,26],relogio:[58,12,20,20],estante:[8,44,38,56],gaveta:[48,76,40,24],porta:[94,46,28,56],tapete:[30,128,68,24]};


function igHit(lx,ly){const sac=Ig.scene==='sac',H=sac?IG_SAC:IG_HOT,o=sac?['porta','gaveta','relogio','sinos','estante','tapete']:['chest','cande','quadro','janela','armario','banco'];for(const k of o){const [a,b,w,h]=H[k];if(lx>=a&&lx<=a+w&&ly>=b&&ly<=b+h)return k;}return null;}


function startIgreja(){


  stopIgreja();


  Object.assign(Ig,{running:true,t0:performance.now(),hints:0,wrong:0,has:{},lit:false,cab:false,open:false,drawer:false,sacOpen:false,seen15:false,scene:'nave',idle:0,spark:0});


  $('#ig-ovl').classList.add('hide');$('#btn-ig-go').textContent='SACRISTIA ▸';igMsg('Você está trancada(o) na igreja. Ache a saída: há mais de um cômodo.');igInv();showTip('tip-igreja',6000);


  Ig.timer=setInterval(()=>{if(!Ig.running)return;$('#ig-hud').textContent=Math.floor((performance.now()-Ig.t0)/1000)+'s';Ig.idle++;Ig.spark=Ig.idle>=25?1:0;igDraw();},500);


  igDraw();


}


function igAct(k){


  const I=Ig;I.idle=0;I.spark=0;SFX.click();


  if(I.scene==='nave'){


    if(k==='banco'){if(!I.has.chave&&!I.cab){I.has.chave=true;igMsg('Sob o banco, uma chavinha dourada brilha.');SFX.ok();}else igMsg('Só bancos de madeira. Nada mais aqui.');}


    else if(k==='armario'){if(I.cab)igMsg('O armário está vazio agora.');else if(I.has.chave){I.cab=true;I.has.chave=false;I.has.fosforo=true;igMsg('A chavinha abriu! Dentro: uma caixa de fósforos.');SFX.ok();}else igMsg('Trancado. A fechadura é pequena.');}


    else if(k==='cande'){if(I.lit)igMsg('Doze chamas dançando no candelabro. Doze.');else if(I.has.fosforo){I.lit=true;I.has.fosforo=false;igMsg('As velas acendem uma a uma… doze chamas. DOZE.');SFX.win();}else igMsg('Velas apagadas, dá pra ver pouco. Falta fogo.');}


    else if(k==='quadro'){I.seen15=true;igMsg('Quadro de cânticos: "Hoje é dia 15." Hmm, o dia…');}


    else if(k==='janela')igMsg('O vitral pinta o chão de cores. Lindo, mas não ajuda em nada.');


    else if(k==='chest'){if(I.open)igMsg('O baú está vazio.');else igCode('1512',4,()=>{I.open=true;I.has.chaveSac=true;igMsg('O baú abriu! Dentro: uma chave prateada. Tente a porta da SACRISTIA.');SFX.win();igInv();igDraw();});}


  }else{


    if(k==='sinos')igMsg('Três sinos de bronze, pendurados. TRÊS.');


    else if(k==='relogio')igMsg('O relógio parou nas duas horas. DUAS.');


    else if(k==='estante')igMsg('Sete livros de capa vermelha, todos iguais. SETE.');


    else if(k==='tapete')igMsg('Sob o tapete, um bilhete: "De cima para baixo: sinos, livros, tempo."');


    else if(k==='gaveta'){if(I.drawer)igMsg('A gaveta está vazia.');else igCode('372',3,()=>{I.drawer=true;I.has.chaveG=true;igMsg('A gaveta abriu! Uma chave grande e pesada.');SFX.ok();igInv();igDraw();});}


    else if(k==='porta'){if(I.has.chaveG){igReveal();}else igMsg('A porta da saída. Trancada com uma fechadura enorme.');}


  }


  igInv();igDraw();


}


function igHint(){


  const I=Ig;I.hints++;I.idle=0;


  igMsg(!I.sacOpen?(!I.has.chave&&!I.cab?'Dica: procure algo escondido nos bancos.':I.has.chave?'Dica: o armário da direita tem uma fechadura pequena.':I.cab&&!I.lit?'Dica: algo para acender o candelabro.':!I.open?'Dica: dia (quadro) e mês (chamas) abrem o baú no altar.':'Dica: use o botão SACRISTIA.'):!I.drawer?'Dica: sinos, livros e relógio dão o código da gaveta. O bilhete no tapete diz a ordem.':'Dica: a chave grande abre a porta da saída.');


  SFX.click();


}


function igCode(ans,n,ok){


  const o=$('#ig-ovl');let d=Array(n).fill(0);


  const render=()=>{o.innerHTML='<div class="ig-code"><b>CÓDIGO</b><div class="ig-digits">'+d.map((v,i)=>'<div class="ig-d"><button data-i="'+i+'" data-s="1">▲</button><span>'+v+'</span><button data-i="'+i+'" data-s="-1">▼</button></div>').join('')+'</div><div><button class="btn sm" id="ig-ok">ABRIR</button> <button class="btn sm" id="ig-cancel">VOLTAR</button></div></div>';};


  render();o.classList.remove('hide');


  o.onclick=e=>{const t=e.target;


    if(t.dataset&&t.dataset.s){const i=+t.dataset.i;d[i]=(d[i]+ +t.dataset.s+10)%10;SFX.click();render();}


    else if(t.id==='ig-cancel')o.classList.add('hide');


    else if(t.id==='ig-ok'){o.classList.add('hide');if(d.join('')===ans)ok();else{Ig.wrong++;SFX.bad();igMsg('Código errado. Nada se mexe.');}}


  };


}


function igFinish(){


  if(!Ig.running)return;stopIgreja();


  const sec=Math.floor((performance.now()-Ig.t0)/1000),perfect=Ig.hints===0&&Ig.wrong<=2&&sec<=150,st=perfect?3:(sec<=210?2:1);


  finishPhase(7,st,[{ok:true,text:'Escapou da igreja'},{ok:sec<=210,text:'Em até 210s ('+sec+'s)'},{ok:perfect,text:'Sem dicas, até 2 erros e 150s ★★★'}]);


}


function igDraw(){


  if(Ig.scene!=='sac'){igDrawNave();return;}


  const x=$('#igreja-canvas').getContext('2d'),I=Ig;x.imageSmoothingEnabled=false;


  const f=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h);};


  f(0,0,128,100,'#d8c8a8');f(0,0,128,6,'#8a6a40');


  for(let j=0;j<8;j++)for(let i=0;i<10;i++)f(i*13,100+j*8,13,8,(i+j)%2?'#7a6a58':'#5e5040');


  [[16,10],[28,10],[40,10]].forEach(([a,b])=>{f(a+2,b,2,6,'#444');f(a-1,b+6,8,10,'#c89a30');f(a,b+16,6,3,'#8a6a20');});


  f(58,12,20,20,'#f5ead0');f(60,14,16,16,'#fff');f(67,15,2,8,'#222');f(67,21,6,2,'#222');


  f(8,44,38,56,'#6a4528');for(let j=0;j<3;j++){f(10,46+j*18,34,2,'#8a5a30');}


  for(let i=0;i<7;i++)f(11+(i%4)*8,48+(i<4?0:18),6,15,'#a02828');


  f(48,76,40,24,'#7a4a20');f(50,78,36,10,'#9a6a30');f(64,82,8,3,'#ffd700');


  if(I.drawer)f(50,78,36,10,'#1a1008');


  f(94,46,28,56,'#4a3020');f(96,48,24,52,'#6a4528');f(108,70,6,8,I.has.chaveG?'#ffd700':'#888');


  f(30,128,68,24,'#8a2a3a');f(34,132,60,16,'#b84a5a');f(40,138,48,4,'#e0b020');


  if(I.spark&&Math.floor(performance.now()/400)%2){const k=!I.drawer?IG_SAC.gaveta:IG_SAC.porta;x.fillStyle='#fff';x.fillRect(k[0]+k[2]/2,k[1]+k[3]/2,3,3);x.fillRect(k[0]+k[2]/2-2,k[1]+k[3]/2+1,7,1);}


}


$('#btn-ig-go')?.addEventListener('click',()=>{


  if(!Ig.running)return;SFX.click();


  if(Ig.scene==='sac')Ig.scene='nave';


  else if(Ig.has.chaveSac||Ig.sacOpen){Ig.sacOpen=true;Ig.has.chaveSac=false;Ig.scene='sac';igMsg('Sacristia. Poeira, relógio, livros… procure a saída.');}


  else{igMsg('A porta da sacristia está trancada. Falta uma chave.');return;}


  $('#btn-ig-go').textContent=Ig.scene==='sac'?'◂ NAVE':'SACRISTIA ▸';igInv();igDraw();


});





/* ================= FASE 9 · DUELO DE MAMULENGO ================= */


const Mamu={running:false,raf:0};


const MM_FOES=[{n:'O DOIDO',hair:'#1a1210',brow:'#1a1210',st:1,bald:0},{n:'O VELHO',hair:'#cfcfcf',brow:'#fff',st:0,bald:1},{n:'O MENTIROSO',hair:'#222',brow:'#222',st:1,bald:0}];


const MM_NEED=[1,0,2],MM_HINT=['Ele está se achando demais!','Ele está fervendo de raiva!','Ele está meio avoado...'];


const MM_JK=[['Que penteado lindo!','Você é o melhor boneco!','Que voz bonita!'],['Esse nariz tem CEP!','Cabeça de papel machê!','Esse bigode é de pincel!'],['Olha o passarinho ali!','Atrás de você!','Sua cabeça caiu!']];


function startMamu(){


  stopMamu();const cv=$('#mamu-canvas'),s=sizeCanvas(cv,130);


  Object.assign(Mamu,{x:s.x,W:s.W,H:s.H,running:true,round:0,php:3,rhp:4,wrong:0,state:'intro',t:0,dir:-1,mood:0,line:'',lineT:0,shake:0,lunge:0,flash:0,last:performance.now()});


  $('#mamu-msg').classList.add('hide');showTip('tip-mamu',6000);mmSay('Rodada 1: '+MM_FOES[0].n+'!');


  Mamu.raf=requestAnimationFrame(mmTick);


}


function stopMamu(){Mamu.running=false;cancelAnimationFrame(Mamu.raf);}


function mmSay(t){Mamu.say=t;}


function mmHit(){const M=Mamu;M.php--;M.shake=.35;M.lunge=.35;SFX.bad();M.flash=.3;


  if(M.php<=0){M.running=false;showMsg('#mamu-msg','O BONECO CAIU!\nToca para tentar de novo',startMamu);}else{M.state='wait';M.t=0;M.wait=.8+Math.random()*.8;}}


function mmDir(d){const M=Mamu;if(!M.running||M.state!=='tele')return;


  if(d===M.dir){M.state='expose';M.t=0;M.mood=Math.floor(Math.random()*3);mmSay('Repórter: '+MM_HINT[M.mood]);SFX.ok();M.line='';}else mmHit();}


function mmJoke(j){const M=Mamu;if(!M.running||M.state!=='expose')return;


  M.line=MM_JK[j][Math.floor(Math.random()*3)];M.lineT=1.2;


  if(j===MM_NEED[M.mood]){M.rhp-=2;SFX.win();mmSay('Repórter: ACERTOU EM CHEIO!');


    if(M.rhp<=0){if(M.round>=2){mmWin();return;}M.round++;M.rhp=4;M.state='intro';M.t=0;mmSay('Rodada '+(M.round+1)+': '+MM_FOES[M.round].n+'!');return;}}


  else{M.wrong++;SFX.bad();mmSay('Repórter: Essa não colou...');}


  M.state='wait';M.t=0;M.wait=.9;}


function mmWin(){const M=Mamu;M.running=false;const st=(M.php===3&&M.wrong===0)?3:(M.php>=2?2:1);


  finishPhase(5,st,[{ok:true,text:'Venceu os 3 bonecos'},{ok:M.php>=2,text:'Perdeu no máximo 1 coração'},{ok:M.php===3&&M.wrong===0,text:'Sem apanhar e sem piada errada ★★★'}]);}


function mmTick(now){const M=Mamu;if(!M.running)return;const dt=Math.min(.05,(now-M.last)/1000);M.last=now;


  M.t+=dt;M.shake=Math.max(0,M.shake-dt);M.lunge=Math.max(0,M.lunge-dt);M.flash=Math.max(0,M.flash-dt);M.lineT-=dt;


  if(M.state==='intro'&&M.t>1.6){M.state='wait';M.t=0;M.wait=.7;}


  else if(M.state==='wait'&&M.t>=M.wait){M.state='tele';M.t=0;M.dir=Math.floor(Math.random()*3);M.win=Math.max(.45,1-M.round*.14);SFX.tone(660,.1,'square',.05);}


  else if(M.state==='tele'&&M.t>=M.win)mmHit();


  else if(M.state==='expose'&&M.t>3.4){M.state='wait';M.t=0;M.wait=.6;mmSay('Repórter: Perdeu a deixa!');}


  mmDraw();$('#mamu-hud').textContent='R'+(M.round+1)+' · '+'♥'.repeat(Math.max(0,M.php));


  ['btn-mm-0','btn-mm-1','btn-mm-2'].forEach(i=>{const b=$('#'+i);if(b)b.style.opacity=M.state==='expose'?.35:1;});


  ['btn-mj-0','btn-mj-1','btn-mj-2'].forEach(i=>{const b=$('#'+i);if(b)b.style.opacity=M.state==='expose'?1:.35;});


  M.raf=requestAnimationFrame(mmTick);}


function mmPuppet(x,cx,cy,f,sc,hero,lunge){


  x.save();x.translate(Math.round(cx+lunge),Math.round(cy));x.scale(sc,sc);const q=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h);};


  q(-14,16,28,40,hero?'#c0392b':'#2f6b9a');q(-10,16,20,6,'#fff');


  q(-18,-22,36,40,'#e8946a');q(-18,-22,4,40,'rgba(0,0,0,.12)');


  if(hero||!f.bald){q(-20,-28,40,12,hero?'#1a1210':f.hair);if(hero){q(-22,-24,8,10,'#1a1210');q(14,-24,8,10,'#1a1210');}}else{q(-22,-14,6,16,f.hair);q(16,-14,6,16,f.hair);}


  q(-12,-12,8,8,'#fff');q(4,-12,8,8,'#fff');q(-9,-9,4,5,'#111');q(6,-9,4,5,'#111');


  q(-14,-17,12,3,hero?'#1a1210':f.brow);q(2,-17,12,3,hero?'#1a1210':f.brow);


  q(-3,-4,6,10,'#d07a50');


  if(hero||f.st){q(-12,8,24,4,hero?'#1a1210':f.hair);}


  if(hero)q(-3,14,6,4,'#1a1210');


  q(-8,12,16,3,'#7a2020');x.restore();}


function mmDraw(){


  const M=Mamu,x=M.x,W=M.W,H=M.H,sx=M.shake>0?(Math.random()-.5)*6:0;x.save();x.translate(sx,0);


  x.fillStyle='#e8dcc0';x.fillRect(0,0,W,H);


  for(let i=0;i<3;i++){x.fillStyle='#b08850';x.fillRect(10,H*.3+i*H*.13,W-20,5);for(let k=0;k<6;k++){x.fillStyle=['#c49a52','#6a4528','#d8a060','#7a9a50'][(k+i)%4];x.fillRect(22+k*(W-50)/6,H*.3+i*H*.13-18,18,18);}}


  x.fillStyle='#111';x.fillRect(0,0,W,30);x.fillStyle='#fff';x.font='bold 14px monospace';x.textAlign='center';x.fillText('TV-MAMULENGO',W/2,20);


  x.fillStyle='#ffd23a';x.fillRect(W-30,0,30,30);x.fillStyle='#111';x.font='bold 9px monospace';x.fillText('4K',W-15,19);


  // repórter Letícia


  const rx=W/2,ry=70;x.fillStyle='#2a1a14';x.fillRect(rx-22,ry-26,44,52);x.fillStyle='#e8b090';x.fillRect(rx-15,ry-18,30,34);x.fillStyle='#111';x.fillRect(rx-9,ry-6,4,4);x.fillRect(rx+5,ry-6,4,4);x.fillStyle='#c0392b';x.fillRect(rx-7,ry+6,14,3);x.fillStyle='#ffd23a';x.fillRect(rx+16,ry+4,14,10);x.fillStyle='#111';x.font='bold 6px monospace';x.fillText('TV',rx+23,ry+12);


  x.fillStyle='#fff';x.fillRect(8,104,W-16,24);x.fillStyle='#111';x.font='bold 10px monospace';x.fillText(M.say||'',W/2,120);


  // bonecos


  const f=MM_FOES[M.round],by=H-100,lg=M.lunge>0?(M.lunge/.35)*40:0;


  mmPuppet(x,W*.27,by,{},1.5,true,M.state==='expose'&&M.line?20:0);


  mmPuppet(x,W*.73,by,f,1.5,false,-lg);


  x.fillStyle='#f0a030';x.fillRect(0,H-46,W,46);for(let i=0;i<W;i+=24){x.fillStyle=i%48?'#e0556a':'#4aa0d0';x.fillRect(i,H-46,12,12);}


  // HUD


  x.fillStyle='#111';x.font='bold 9px monospace';x.textAlign='left';x.fillText(f.n,W*.5+12,H-172);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(W*.5+12,H-164,W*.42,8);x.fillStyle='#d33';x.fillRect(W*.5+12,H-164,W*.42*Math.max(0,M.rhp)/4,8);


  x.textAlign='center';


  if(M.state==='tele'){const a=['◀','▲','▶'][M.dir];x.fillStyle='#d33';x.font='bold 46px monospace';x.fillText(a,W*.73,H-190);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(W*.73-30,H-182,60,6);x.fillStyle='#ffd23a';x.fillRect(W*.73-30,H-182,60*(1-M.t/M.win),6);}


  if(M.state==='expose'){x.fillStyle='#fff';x.font='bold 11px monospace';x.fillText('ESCOLHA A PIADA!',W/2,150);}


  if(M.lineT>0&&M.line){x.fillStyle='#fff';x.fillRect(W*.04,H-190,W*.5,22);x.fillStyle='#111';x.font='bold 8px monospace';x.fillText(M.line,W*.29,H-175);}


  if(M.flash>0){x.fillStyle='rgba(220,40,40,.25)';x.fillRect(-10,0,W+20,H);}


  x.restore();}


$('#btn-back-mamu')?.addEventListener('click',()=>{SFX.click();stopMamu();view('map');});


for(let i=0;i<3;i++){holdBtn('btn-mm-'+i,()=>mmDir(i));holdBtn('btn-mj-'+i,()=>mmJoke(i));}





/* ================= teclado + mapa ================= */


document.addEventListener('keydown',e=>{


  const k=e.key.toLowerCase();


  if(Race.running){if(k==='arrowleft'||k==='a')raceMove(-1);else if(k==='arrowright'||k==='d')raceMove(1);else if(k===' '||k==='arrowup'||k==='w'){e.preventDefault();raceBoost();}else if(k==='x'||k==='arrowdown'||k==='s')raceItem();}


  if(Mamu.running){const i=['arrowleft','arrowup','arrowright'].indexOf(k);if(i>=0)mmDir(i);if(k>='1'&&k<='3')mmJoke(+k-1);}


  if(Fg.running){if(k===' '){e.preventDefault();fgPower();}const i=['d','f','j','k'].indexOf(k);if(i>=0&&!e.repeat)fgPress(i);}


});


$$('.node').forEach(n=>{


  const l=+n.dataset.l;if(l<5)return;


  n.addEventListener('click',()=>{


    if(n.classList.contains('lock'))return;


    if(l===5){view('mamu');startMamu();}


    if(l===6){view('fogos');startFogos();}


    if(l===7){view('igreja');startIgreja();}


  });


});


refreshMap();








/* ===== BAÚ SECRETO (álbum 11/11) ===== */


const SECRET_TEXT='Você completou o álbum inteiro.\nDois anos de memórias, e ainda tem tanta página em branco pra gente escrever.\nObrigado por cada foto, cada risada e cada fase deste jogo.\nTe amo, Letícia.\n— Lucas';


function openSecret(){


  closeSticker();G.albumChestOpened=true;save();


  const m=document.createElement('div');m.id='sticker-view';


  m.innerHTML='<div class="sv-card"><b class="sv-name" style="color:#c0305a">BAÚ SECRETO</b><img class="sv-img" alt=""><div class="sv-name" style="white-space:pre-line;line-height:1.8;max-width:420px">'+SECRET_TEXT+'</div><div class="sv-btns"></div></div>';


  document.body.appendChild(m);


  pixelate('stickers/fogos1.png',u=>{m.querySelector('.sv-img').src=u;});


  const b=document.createElement('button');b.className='btn sm';b.textContent='FECHAR';b.onclick=()=>{SFX.click();closeSticker();};m.querySelector('.sv-btns').appendChild(b);


  for(let i=0;i<8;i++)setTimeout(()=>{try{SFX.tone(500+i*90,.12,'triangle',.05);}catch(e){}},i*110);


}




/* ===== VAMPIRO v2: taça lançada para o lado que você anda, recarga de 7s ===== */

{const _upd=updateParty,_drw=drawParty,_sp=startParty;

updateParty=function(){const P=Party;if(P.keys.left)P.face=-1;if(P.keys.right)P.face=1;

  if(P.tcd>0){P.tcd--;const b=$('#p-distract');b.textContent=P.tcd>0?'TAÇA '+Math.ceil(P.tcd/60):'TAÇA';if(!P.tcd)b.classList.add('ready');else b.classList.remove('ready');}

  if(P.tl>0)P.tl--;

  P.guests.forEach(g=>{if(g.dist>0){g.dist--;if(!g.bitten&&Math.abs(g.x-P.tx)>6)g.x+=Math.sign(P.tx-g.x)*.7;g.lookTimer=Math.max(g.lookTimer||0,40);}});

  _upd();};

drawParty=function(){_drw();const P=Party,x=P.ctx;if(P.tl>0){const t=120-P.tl;x.strokeStyle='rgba(255,224,128,'+(1-t/120)+')';x.lineWidth=2;x.beginPath();x.arc(P.tx,P.floorY-10,t*.7,0,6.3);x.stroke();x.fillStyle='#ffe080';x.fillRect(P.tx-4,P.floorY-20,8,12);x.fillStyle='#fff';x.fillRect(P.tx-1,P.floorY-8,2,6);}};

startParty=function(){_sp();Object.assign(Party,{tcd:0,tl:0,tx:-1,face:1});const b=$('#p-distract');b.textContent='TAÇA';b.classList.add('ready');};

}



/* ===== FASE 12 · FORMATURA DUNGEON (roguelike curto, 3 provas = 3 chefes) ===== */

Object.assign(PHASE_NAMES,{8:'Formatura Dungeon'});Object.assign(PHASE_PHRASE,{8:'Diploma na mão e você ao meu lado. Missão cumprida.'});PACKS[8]=[];

const Dg={running:false,raf:0};

const DG_BOSS=[{n:'PROVA DE CÁLCULO',hp:36,c:'#2a4a3a',s:'∫'},{n:'PROVA DE FÍSICA',hp:50,c:'#2a3a6a',s:'⚛'},{n:'O TCC',hp:70,c:'#6a2a3a',s:'TCC'}];

const DG_UP=[{t:'TIRO DUPLO',f:p=>p.shots++},{t:'+VELOCIDADE',f:p=>p.spd+=.6},{t:'+DANO',f:p=>p.dmg+=.5},{t:'+1 VIDA',f:p=>p.hp=Math.min(10,p.hp+3)},{t:'TIRO RÁPIDO',f:p=>p.rate=Math.max(5,p.rate-3)}];

function startDg(){

  stopDg();const cv=$('#dg-canvas'),s=sizeCanvas(cv,10);

  Object.assign(Dg,{cv,x:s.x,W:s.W,H:s.H,running:true,room:0,pl:{x:s.W/2,y:s.H-70,hp:9,spd:3,dmg:1.5,shots:2,rate:12,cd:0,inv:0},tx:null,key:{},bl:[],eb:[],mn:[],ps:[],pause:false,t:0,hits:0});

  dgBoss();$('#dg-ovl').classList.add('hide');showTip('tip-dg',5000);Dg.raf=requestAnimationFrame(dgTick);

}

function stopDg(){Dg.running=false;cancelAnimationFrame(Dg.raf);}

function dgBoss(){const D=Dg,b=DG_BOSS[D.room];D.boss={x:D.W/2,y:70,hp:b.hp,max:b.hp,t:0,dir:1,...b};D.bl=[];D.eb=[];D.mn=[];}

function dgShot(x,y,a,sp,r){Dg.eb.push({x,y,vx:Math.cos(a)*sp*.7,vy:Math.sin(a)*sp*.7,r:r||3});}

function dgTick(){

  const D=Dg;if(!D.running)return;D.raf=requestAnimationFrame(dgTick);if(!D.pause)dgUpdate();dgDraw();

}

function dgUpdate(){

  const D=Dg,p=D.pl,b=D.boss,W=D.W,H=D.H;D.t++;b.t++;

  let dx=0,dy=0;

  if(D.key.ArrowLeft||D.key.a)dx-=1;if(D.key.ArrowRight||D.key.d)dx+=1;if(D.key.ArrowUp||D.key.w)dy-=1;if(D.key.ArrowDown||D.key.s)dy+=1;

  if(D.tx){const ex=D.tx.x-p.x,ey=D.tx.y-60-p.y,L=Math.hypot(ex,ey);if(L>6){dx=ex/L;dy=ey/L;}}

  p.x=Math.max(12,Math.min(W-12,p.x+dx*p.spd));p.y=Math.max(H*.35,Math.min(H-24,p.y+dy*p.spd));p.inv=Math.max(0,p.inv-1);

  if(--p.cd<=0){p.cd=p.rate;const tg=D.mn.length?D.mn[0]:b;for(let i=0;i<p.shots;i++){const a=Math.atan2(tg.y-p.y,tg.x-p.x)+(i-(p.shots-1)/2)*.18;D.bl.push({x:p.x,y:p.y-8,vx:Math.cos(a)*6,vy:Math.sin(a)*6});}}

  D.bl.forEach(q=>{q.x+=q.vx;q.y+=q.vy;});

  const hpR=b.hp/b.max,k=D.room;

  b.x+=b.dir*(1+k*.4);if(b.x<50||b.x>W-50)b.dir*=-1;

  const fast=hpR<.5?1.2:1;

  if(k===0){if(b.t%Math.floor(140/fast)===0)for(let i=0;i<6;i++)dgShot(b.x,b.y,i*Math.PI/4+b.t*.01,1.8*fast);if(b.t%Math.floor(100/fast)===0)dgShot(b.x,b.y,Math.atan2(p.y-b.y,p.x-b.x),2.2);}

  if(k===1){if(b.t%Math.floor(80/fast)===0)for(let i=-1;i<=1;i++)dgShot(b.x,b.y,Math.atan2(p.y-b.y,p.x-b.x)+i*.3,2.4);if(b.t%9===0)dgShot(b.x,b.y,b.t*.09,1.5,3);if(b.t%420===0&&D.mn.length<1)D.mn.push({x:b.x,y:b.y,hp:5});}

  if(k===2){if(b.t%Math.floor(130/fast)===0)for(let i=0;i<(hpR<.5?10:8);i++)dgShot(b.x,b.y,i*6.283/(hpR<.5?10:8)+b.t*.02,2);if(b.t%12===0)dgShot(b.x,b.y,b.t*.13,1.7,3);if(b.t%360===0&&D.mn.length<1)D.mn.push({x:b.x,y:b.y,hp:4});}

  D.mn.forEach(m2=>{const a=Math.atan2(p.y-m2.y,p.x-m2.x);m2.x+=Math.cos(a)*.45;m2.y+=Math.sin(a)*.45;if(Math.hypot(m2.x-p.x,m2.y-p.y)<14)dgHurt();});

  D.bl=D.bl.filter(q=>{

    for(const m2 of D.mn)if(Math.hypot(q.x-m2.x,q.y-m2.y)<12){m2.hp-=p.dmg;return false;}

    if(Math.abs(q.x-b.x)<30&&Math.abs(q.y-b.y)<24){b.hp-=p.dmg;SFX.tone(300,.03,'square',.02);return false;}

    return q.y>-10&&q.y<H&&q.x>0&&q.x<W;});

  D.mn=D.mn.filter(m2=>m2.hp>0);

  D.eb=D.eb.filter(e=>{e.x+=e.vx;e.y+=e.vy;if(Math.hypot(e.x-p.x,e.y-p.y)<e.r+2){dgHurt();return false;}return e.x>-10&&e.x<W+10&&e.y>-10&&e.y<H+10;});

  if(b.hp<=0){SFX.win();D.room++;D.eb=[];D.bl=[];if(D.room>=3){D.running=false;const hp=p.hp;setTimeout(()=>{stopDg();finishPhase(8,hp>=5?3:hp>=2?2:1,[{ok:true,text:'Todas as provas concluídas'},{ok:hp>=2,text:'Terminou com 2+ vidas'},{ok:hp>=5,text:'Terminou com 5+ vidas ★★★'}]);},700);}else dgPick();}

}

function dgHurt(){const D=Dg,p=D.pl;if(p.inv>0)return;p.hp--;p.inv=130;D.hits++;SFX.bad();if(p.hp<=0){D.running=false;stopDg();const o=$('#dg-ovl');o.innerHTML='<div class="ig-code"><b>REPROVADA!\nToque para tentar de novo</b></div>';o.classList.remove('hide');o.onclick=()=>{o.onclick=null;startDg();};}}

function dgPick(){

  const D=Dg,o=$('#dg-ovl'),opts=DG_UP.slice().sort(()=>Math.random()-.5).slice(0,3);D.pause=true;

  o.innerHTML='<div class="ig-code"><b>PROVA '+D.room+' FEITA!\nEscolha um upgrade</b><div style="display:flex;flex-direction:column;gap:8px">'+opts.map((u,i)=>'<button class="btn" data-u="'+i+'">'+u.t+'</button>').join('')+'</div></div>';o.classList.remove('hide');

  o.onclick=e=>{const i=e.target.dataset&&e.target.dataset.u;if(i==null)return;opts[i].f(D.pl);D.pl.hp=Math.min(10,D.pl.hp+2);SFX.ok();o.classList.add('hide');o.onclick=null;D.pause=false;dgBoss();};

}

function dgDraw(){

  const D=Dg,x=D.x,W=D.W,H=D.H,p=D.pl,b=D.boss,f=(a,c,w,h,col)=>{x.fillStyle=col;x.fillRect(a,c,w,h);};

  f(0,0,W,H,'#1a1424');for(let j=0;j<H/32;j++)for(let i=0;i<W/32;i++)if((i+j)%2)f(i*32,j*32,32,32,'#201a2c');

  f(0,0,W,40,'#2a2038');

  // chefe

  const sh=b.t%20<10?0:2;f(b.x-28,b.y-24+sh,56,48,b.c);f(b.x-24,b.y-20+sh,48,40,'#fff2');x.fillStyle='#fff';x.font='bold 18px monospace';x.textAlign='center';x.fillText(b.s,b.x,b.y+7+sh);f(b.x-14,b.y-12+sh,6,6,'#ff4060');f(b.x+8,b.y-12+sh,6,6,'#ff4060');

  D.mn.forEach(m2=>{f(m2.x-8,m2.y-8,16,16,'#c05070');f(m2.x-4,m2.y-3,3,3,'#fff');f(m2.x+2,m2.y-3,3,3,'#fff');});

  D.bl.forEach(q=>f(q.x-2,q.y-2,5,5,'#ffd23a'));

  D.eb.forEach(e=>{f(e.x-e.r,e.y-e.r,e.r*2,e.r*2,'#ff6b9d');f(e.x-1,e.y-1,2,2,'#fff');});

  if(p.inv%8<4){f(p.x-8,p.y-4,16,18,'#fff');f(p.x-6,p.y-14,12,10,'#c89a78');f(p.x-8,p.y-18,16,5,'#111');f(p.x-11,p.y-15,22,3,'#111');f(p.x+7,p.y-15,2,8,'#ffd23a');f(p.x-7,p.y-10,3,10,'#3a2418');f(p.x+4,p.y-10,3,10,'#3a2418');}

  // HUD

  f(10,H-18,W-20,3,'#0006');for(let i=0;i<p.hp;i++){f(12+i*16,10,12,10,'#ff4060');}

  f(W*.2,H-24,W*.6,8,'#0008');f(W*.2,H-24,W*.6*Math.max(0,b.hp/b.max),8,'#ff8c42');x.fillStyle='#fff';x.font='bold 9px monospace';x.textAlign='center';x.fillText(b.n,W/2,H-30);

}

$('#dg-canvas')?.addEventListener('pointerdown',e=>{const r2=e.target.getBoundingClientRect();Dg.tx={x:e.clientX-r2.left,y:e.clientY-r2.top};e.target.setPointerCapture?.(e.pointerId);});

$('#dg-canvas')?.addEventListener('pointermove',e=>{if(Dg.tx){const r2=e.target.getBoundingClientRect();Dg.tx={x:e.clientX-r2.left,y:e.clientY-r2.top};}});

['pointerup','pointercancel'].forEach(ev=>$('#dg-canvas')?.addEventListener(ev,()=>{Dg.tx=null;}));

document.addEventListener('keydown',e=>{if(Dg.running)Dg.key[e.key]=true;});document.addEventListener('keyup',e=>{Dg.key[e.key]=false;});

$('#btn-back-dg')?.addEventListener('click',()=>{SFX.click();stopDg();view('map');});

$$('.node').forEach(n=>{if(+n.dataset.l!==8)return;n.addEventListener('click',()=>{if(n.classList.contains('lock'))return;view('dg');startDg();});});

refreshMap();



/* ===== ESTRADA v2 + ESCUDO SAXÃO v2: mesma lógica, visual refeito ===== */

{

const R_=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};

const SK=[['#ff9a5a','#6a3a6a','#1a1030'],['#3a3a78','#241a48','#0e0a22'],['#141238','#0c0a24','#05040f']];

function carTop(c,x,y,w,h,col,lt,dk,oncoming,player){

  const bx=x-w/2,by=y-h/2;

  R_(c,bx+2,by+4,w,h,'rgba(0,0,0,.35)');

  R_(c,bx,by,w,h,'#07070c');R_(c,bx+1,by+1,w-2,h-2,dk);R_(c,bx+2,by+2,w-4,h-5,col);R_(c,bx+2,by+2,3,h-5,lt);

  R_(c,bx+4,by+h*.3,w-8,h*.34,'#243a52');R_(c,bx+5,by+h*.3+1,w-10,3,'#7fb0d8');R_(c,bx+4,by+h*.5,w-8,h*.14,col);

  R_(c,bx+3,by+h*.66,w-6,h*.22,lt);

  const y1=oncoming?by+h-4:by+1,y2=oncoming?by+h-1:by+h-3;

  R_(c,bx+1,y1,6,3,oncoming?'#fff6b0':'#ff3a4a');R_(c,bx+w-7,y1,6,3,oncoming?'#fff6b0':'#ff3a4a');

  if(oncoming){c.fillStyle='rgba(255,246,176,.14)';c.beginPath();c.moveTo(bx,by+h);c.lineTo(bx-6,by+h+34);c.lineTo(bx+w+6,by+h+34);c.lineTo(bx+w,by+h);c.fill();}

  else{R_(c,bx-1,by+h*.2,2,7,'#0a0a10');R_(c,bx+w-1,by+h*.2,2,7,'#0a0a10');R_(c,bx-1,by+h*.7,2,7,'#0a0a10');R_(c,bx+w-1,by+h*.7,2,7,'#0a0a10');}

  if(player){R_(c,x-1,by+2,2,h-5,'#ffe0f0');c.fillStyle='#fff';c.font='bold 6px monospace';c.textAlign='center';c.fillText('L&L',x,by+h*.5+16);}

}

drawRoad=function(){

  const c=Road.ctx,w=Road.w,h=Road.h;if(!c)return;const k=SK[Road.sky||0],t=Date.now()/1000;

  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,k[0]);g.addColorStop(.5,k[1]);g.addColorStop(1,k[2]);c.fillStyle=Road.tunnel>0?'#07070c':g;c.fillRect(0,0,w,h);

  const roadW=w*.72,left=(w-roadW)/2,mid=left+roadW/2,sc=Road.scroll||0;

  // gramado + faixas de relevo

  R_(c,0,0,left,h,'#15301f');R_(c,left+roadW,0,w-left-roadW,h,'#15301f');

  for(let i=-1;i<h/40+1;i++){R_(c,0,i*40+(sc*.9)%40,left,20,'#1a3a26');R_(c,left+roadW,i*40+(sc*.9)%40,w-left-roadW,20,'#1a3a26');}

  // árvores e postes em parallax

  for(let i=0;i<5;i++){const ty=((sc*.9)+i*h/4.5)%(h+60)-30,lx=left*.45,rx=left+roadW+left*.55;

    R_(c,lx-2,ty+8,4,12,'#4a2e1a');R_(c,lx-9,ty-6,18,16,'#1d5a30');R_(c,lx-6,ty-10,12,8,'#2f8a48');R_(c,lx-4,ty-8,5,3,'#5fc070');

    R_(c,rx-1,ty-6,3,26,'#6a6a78');R_(c,rx-6,ty-8,12,3,'#8a8a98');R_(c,rx-5,ty-5,10,4,'rgba(255,230,120,.5)');}

  // placa L&L

  R_(c,left*.12,h*.28,left*.76,34,'#2a2030');R_(c,left*.12+2,h*.28+2,left*.76-4,18,'#f5ead0');c.fillStyle='#d04068';c.font='bold 8px monospace';c.textAlign='center';c.fillText('L&L',left/2,h*.28+14);c.fillStyle='#e8e0d0';c.fillText('2 anos',left/2,h*.28+29);

  // pista

  R_(c,left,0,roadW,h,'#2c2c36');R_(c,left,0,roadW,h,'rgba(255,255,255,.02)');

  for(let i=0;i<8;i++){const cy=((sc*.5)+i*60)%h;R_(c,mid-20,cy,14,2,'#34343e');R_(c,mid+8,cy+25,14,2,'#34343e');}

  for(let i=-1;i<h/48+1;i++){R_(c,mid-2,i*48+(sc)%48,4,26,'#e8e8e8');}

  for(let i=-1;i<h/16+1;i++){const col=(Math.floor(((sc)/16)+i)%2)?'#d33':'#eee';R_(c,left-5,i*16+(sc)%16,5,16,col);R_(c,left+roadW,i*16+(sc)%16,5,16,col);}

  if(Road.leftClear){R_(c,left,0,roadW/2,h,'rgba(93,211,158,.13)');}

  for(const q of Road.cars){

    const x=Road.laneX[q.lane];

    if(q.special||(Road.lights>0&&!q.oncoming)){c.fillStyle=q.special?'rgba(255,215,0,.35)':'rgba(255,224,128,.25)';c.fillRect(x-20,q.y-q.h/2-6,40,q.h+12);}

    if(q.oncoming)carTop(c,x,q.y,q.w,q.h,'#7a7a88','#a8a8b6','#4a4a58',true,false);

    else carTop(c,x,q.y,q.w,q.h,q.special?'#e8b820':'#2a78b8',q.special?'#ffe070':'#5aa8e8',q.special?'#a07810':'#1a5080',false,false);

  }

  const px=Road.laneX[Road.playerLane]+(Road.drift?(Road.playerLane===0?-3:3):0);

  c.globalAlpha=Road.crash?.55:1;

  c.fillStyle='rgba(255,230,140,.16)';c.beginPath();c.moveTo(px-12,Road.playerY-24);c.lineTo(px-30,Road.playerY-120);c.lineTo(px+30,Road.playerY-120);c.lineTo(px+12,Road.playerY-24);c.fill();

  carTop(c,px,Road.playerY,28,48,'#e04878','#ff8ab0','#a02848',false,true);c.globalAlpha=1;

  if(Road.tunnel>0){c.fillStyle='rgba(0,0,0,.5)';c.fillRect(0,0,w,h);R_(c,0,0,left,h,'#12121a');R_(c,left+roadW,0,w-left-roadW,h,'#12121a');for(let i=0;i<5;i++)R_(c,mid-14,((sc*1.2)+i*h/4)%h,28,3,'rgba(255,230,140,.75)');}

}

playCutscene=function(){

  view('cutscene');const cv=$('#cut-canvas'),c=cv.getContext('2d');cv.width=288;cv.height=288;c.imageSmoothingEnabled=false;

  const tx=$('#cut-text'),btn=$('#btn-cut-next');btn.classList.add('hide');tx.textContent='Chegamos! 📷';

  const T0=performance.now(),L=[[900,'O carro cinza emparelha ao lado...'],[2000,'O vidro desce.'],[3000,'Ela olha, sorri...'],[4200,'E manda o dedo! 🖕 (a gente só ri)']];let li=0,done=false;

  function frame(now){

    if(!document.getElementById('cutscene').classList.contains('active'))return;

    const t=now-T0,S=3;c.save();c.scale(S,S);

    const f=(x,y,w,h,col)=>R_(c,x,y,w,h,col);

    f(0,0,96,96,'#0a0a18');for(let i=0;i<14;i++)f((i*29+t*.02)%96,6+(i*13)%26,1,1,'#fff');f(70,8,10,10,'#f5ead0');f(73,8,7,10,'#0a0a18');

    f(0,40,96,56,'#1c1c28');for(let i=0;i<6;i++)f(((i*40-t*.18)%120+120)%120-12,62,20,2,'#ddd');

    for(let i=0;i<4;i++){const lx=((i*60-t*.25)%200+200)%200-20;f(lx,28,2,30,'#555');f(lx-3,26,8,3,'#ffd86a');f(lx-6,58,14,3,'rgba(255,216,106,.25)');}

    // carro cinza (lado)

    const cx=Math.max(8,96-t*.095);f(cx,38,80,48,'#6a6a78');f(cx,38,80,4,'#9a9aa8');f(cx,82,80,5,'#33333c');f(cx+4,86,14,6,'#111');f(cx+60,86,14,6,'#111');

    const glassTop=t<1600?44:Math.min(60,44+(t-1600)*.02);

    f(cx+14,40,52,34,'#1a2030');

    if(t>2000){ // mulher

      const w=Math.min(1,(t-2000)/600);c.globalAlpha=w;

      f(cx+26,46,28,30,'#111');f(cx+30,50,20,22,'#f0c8a8');f(cx+26,46,28,8,'#111');f(cx+24,54,6,22,'#111');f(cx+50,54,6,22,'#111');

      f(cx+31,57,8,4,'#101018');f(cx+41,57,8,4,'#101018');f(cx+39,58,2,1,'#101018');f(cx+34,66,12,2,'#b03848');f(cx+44,65,2,1,'#b03848');

      f(cx+22,74,36,8,'#5a2a7a');c.globalAlpha=1;}

    // vidro/janela baixando

    f(cx+14,40,52,Math.max(0,glassTop-40)*(t<2000?1.4:0),'rgba(120,170,220,.55)');

    f(cx+12,38,56,3,'#222');f(cx+12,74,56,3,'#222');f(cx+12,38,3,38,'#222');f(cx+65,38,3,38,'#222');

    // mão com dedo

    if(t>3000){const up=Math.min(1,(t-3000)/800),hx=cx+58,hy=78;

      f(hx-7,hy-8,14,10,'#f0c8a8');f(hx-7,hy-8,14,2,'#f8dcc0');f(hx-8,hy-5,2,6,'#d4a888');f(hx+6,hy-5,2,6,'#d4a888');

      f(hx-2,hy-8-16*up,4,16*up+2,'#f0c8a8');f(hx-1,hy-8-16*up,2,3,'#f8dcc0');}

    // painel do nosso carro

    f(0,84,96,12,'#0c0c12');f(0,0,4,96,'#0c0c12');f(92,0,4,96,'#0c0c12');

    c.restore();

    while(li<L.length&&t>L[li][0]){tx.textContent=L[li][1];li++;}

    if(t>5000&&!done){done=true;btn.classList.remove('hide');}

    if(!done||t<6000)requestAnimationFrame(frame);

  }

  requestAnimationFrame(frame);

  btn.onclick=()=>{btn.classList.add('hide');const st=Road.greyClose>=3?3:Road.passed>=3?2:1;

    finishPhase(2,st,[{ok:true,text:'Chegou ao destino'},{ok:Road.passed>=3,text:'Ultrapassou pelo menos 3 carros'},{ok:Road.greyClose>=3,text:'Passou perto de 3 cinzas (★★★)'}]);};

};

drawWar=function(){

  const c=War.ctx,w=War.w,h=War.h,gy=War.ground,t=Date.now()/1000;if(!c)return;

  c.save();if(War.shake>0)c.translate((Math.random()-.5)*War.shake,(Math.random()-.5)*War.shake);

  const g=c.createLinearGradient(0,0,0,gy);g.addColorStop(0,'#2a2858');g.addColorStop(.55,'#c0507a');g.addColorStop(1,'#ffb060');c.fillStyle=g;c.fillRect(-10,-10,w+20,gy+10);

  c.fillStyle='#ffe0a0';c.beginPath();c.arc(w*.72,gy-60,22,0,6.3);c.fill();

  c.fillStyle='#3a2a5a';c.beginPath();c.moveTo(0,gy-20);for(let x=0;x<=w;x+=20)c.lineTo(x,gy-50-Math.abs(Math.sin(x*.02+1))*40);c.lineTo(w,gy-20);c.fill();

  R_(c,0,gy-24,w,24,'#243a5a');for(let i=0;i<8;i++)R_(c,(i*53+t*12)%w,gy-18+(i%3)*5,16,2,'rgba(255,255,255,.2)');

  for(const sx of [w*.55,w*.85]){const bob=Math.sin(t*2+sx)*2;R_(c,sx-18,gy-30+bob,36,5,'#1a1220');R_(c,sx-1,gy-52+bob,2,22,'#1a1220');c.fillStyle='#8a2a2a';c.fillRect(sx-12,gy-50+bob,24,18);}

  R_(c,0,gy,w,h-gy,'#3a2a1a');R_(c,0,gy,w,6,'#4a8a38');for(let i=0;i<w;i+=7)R_(c,i,gy-2-(i%3),2,3,'#5aa848');

  // estandarte

  const bh=War.bannerHp/3;R_(c,6,gy-70,3,70,'#5a4020');R_(c,9,gy-68,22,16,bh>.6?'#2a6ad8':bh>.3?'#d8a82a':'#d83a3a');R_(c,16,gy-68,3,16,'#fff');R_(c,9,gy-62,22,3,'#fff');

  const p=War.player,px=p.x,py=p.y;

  if(p.charging){c.fillStyle='rgba(255,220,120,'+(.15+p.charge/400)+')';c.beginPath();c.arc(px+14,py+22,28+p.charge/8,0,6.3);c.fill();}

  // cavaleiro saxão

  R_(c,px+3,py+40,22,3,'rgba(0,0,0,.3)');R_(c,px+5,py+28,6,14,'#3a3a50');R_(c,px+15,py+28,6,14,'#3a3a50');R_(c,px+3,py+12,22,18,'#2a5ac8');R_(c,px+3,py+12,22,4,'#4a7ae8');R_(c,px+3,py+26,22,3,'#d8d8e0');

  R_(c,px+6,py,16,12,'#f0c8a8');R_(c,px+5,py-3,18,7,'#9a9aa8');R_(c,px+11,py-5,6,3,'#d8d8e0');R_(c,px+17,py+4,3,3,'#1a1210');

  if(p.defending>0){R_(c,px+20,py+4,16,34,'#0006');R_(c,px+19,py+3,16,34,'#d8d0c0');R_(c,px+26,py+3,3,34,'#c04040');R_(c,px+19,py+17,16,3,'#c04040');c.fillStyle='rgba(120,200,255,.25)';c.beginPath();c.arc(px+27,py+20,26,0,6.3);c.fill();}

  else{R_(c,px-4,py+14,10,20,'#d8d0c0');R_(c,px-1,py+14,3,20,'#c04040');}

  if(p.attacking>0){const a=p.attacking/14,s=p._strong;c.strokeStyle=s?'#ffd23a':'#fff';c.lineWidth=s?6:4;c.beginPath();c.arc(px+14,py+20,38,-1.2+(1-a)*1.6,-.5+(1-a)*1.6);c.stroke();R_(c,px+24,py+14,26*(1.2-a*.4),3,'#e8e8f0');}

  else if(!p.defending>0||true)R_(c,px+24,py+16,3,20,'#e8e8f0');

  if(War.pose>0)R_(c,px+22,py-14,3,24,'#fff');

  (War.arrows||[]).forEach(a=>{R_(c,a.x,a.y,14,2,'#e8d8a8');R_(c,a.x+12,a.y-1,3,4,'#aaa');});

  // vikings

  for(const e of War.enemies){

    c.save();if(e.dead>0){c.globalAlpha=e.dead/18;c.translate(0,(18-e.dead)*.8);}

    const ex=e.x,ey=e.y,fl=e.hit>0&&e.hit%4<2,bw=e.tank?e.w+6:e.w,bhh=e.h;

    R_(c,ex,ey+bhh-3,bw,3,'rgba(0,0,0,.3)');R_(c,ex+3,ey+bhh*.62,7,bhh*.38,'#4a3a2a');R_(c,ex+bw-10,ey+bhh*.62,7,bhh*.38,'#4a3a2a');

    R_(c,ex,ey+bhh*.28,bw,bhh*.38,fl?'#fff':e.tank?'#6a6a78':'#8a3a2a');R_(c,ex+4,ey+bhh*.06,bw-8,bhh*.24,fl?'#fff':'#e8b890');R_(c,ex+3,ey+bhh*.2,bw-6,6,'#d86a20');

    R_(c,ex+2,ey,bw-4,6,'#8a8a98');R_(c,ex-2,ey-6,4,8,'#eee');R_(c,ex+bw-2,ey-6,4,8,'#eee');R_(c,ex+6,ey+bhh*.14,3,3,'#111');

    R_(c,ex-6,ey+bhh*.3,10,16,'#7a5a30');R_(c,ex-3,ey+bhh*.3,4,16,'#c8a850');

    if(e.tank){for(let i=0;i<e.maxHp;i++)R_(c,ex+i*8,ey-12,6,3,i<e.hp?'#ff4060':'#333');}

    if(e.telegraph){c.fillStyle='#ff3a4a';c.font='bold 14px monospace';c.textAlign='center';c.fillText('!',ex+bw/2,ey-14);}

    c.restore();

  }

  c.restore();

};

}



/* ===== FIGURINHAS distribuídas por tema ===== */

{const by=id=>ALL_STICKERS.find(s=>s.id===id);

 const D={1:[2],2:[5],3:[4],4:[7],5:[10,11],6:[1,9],7:[8],8:[6,3]};   // comida:língua · estrada:fantasia Cars · batalha:óculos · festa:selfie noite · mamulengo:2 · fogos:2 · igreja:1 · formatura:formatura+rua

 Object.keys(PACKS).forEach(k=>delete PACKS[k]);Object.entries(D).forEach(([k,v])=>{PACKS[k]=v.map(by);});}



/* ===== COZINHA v2: cenário em pixel art ===== */

{const w=bake(16,16,x=>{r(x,0,0,16,16,'#e6ddc8');r(x,0,15,16,1,'#bfb298');r(x,15,0,1,16,'#bfb298');r(x,0,7,16,1,'#d6cbb0');r(x,3,3,2,1,'#fff');},3),

 f=bake(16,16,x=>{r(x,0,0,16,16,'#8a5a32');r(x,0,0,16,1,'#6a4222');r(x,0,8,16,1,'#6a4222');r(x,7,0,1,8,'#6a4222');r(x,12,8,1,8,'#6a4222');r(x,2,3,3,1,'#a06a3a');r(x,9,11,3,1,'#a06a3a');},3);

 const root=document.documentElement.style;root.setProperty('--wall','url('+w+')');root.setProperty('--floor','url('+f+')');}



/* ===== FINAL: garrafa na praia ===== */

const END_TEXT='Para, Letícia\n\nHoje é um dos dias mais felizes da minha vida, dois anos da melhor escolha que fiz na vida, dois anos da melhor fase que já tive e dois anos de certezas.\n\nTe amo muito, sempre vou amar, você é uma mulher incrível e uma pessoa maravilhosa. Obrigado por estar comigo sempre, e saiba que sempre estarei com você.\n\n— Lucas';
const END_LINES=END_TEXT.split('\n').flatMap(p=>{if(!p)return [''];const out=[];let l='';p.split(' ').forEach(w=>{if((l+' '+w).trim().length>26){out.push(l);l=w;}else l=(l+' '+w).trim();});out.push(l);return out;});

{

const _v=view;

function allDone(){return [1,2,3,4,5,6,7,8].every(n=>G.done.includes(n));}

view=function(n){if(n==='map'&&allDone()&&!G.endSeen){G.endSeen=true;save();playEnding();return;}_v(n);};

const hash=i=>{const s=Math.sin(i*127.1)*43758.5453;return s-Math.floor(s);};

function playEnding(){

  let sec=document.getElementById('ending');

  if(!sec){sec=document.createElement('section');sec.id='ending';sec.className='view';sec.innerHTML='<canvas id="end-canvas"></canvas><div id="end-txt"></div><button id="end-btn" class="btn hide">VOLTAR AO MAPA</button>';document.getElementById('map').parentElement.appendChild(sec);}

  _v('ending');

  const cv=document.getElementById('end-canvas'),tx=document.getElementById('end-txt'),bt=document.getElementById('end-btn'),dpr=Math.min(devicePixelRatio||1,2),Q=3;

  const W=sec.clientWidth||innerWidth,H=sec.clientHeight||innerHeight;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';

  const c=cv.getContext('2d'),oc=document.createElement('canvas');oc.width=Math.ceil(W/Q);oc.height=Math.ceil(H/Q);const o=oc.getContext('2d'),tc=document.createElement('canvas');tc.width=Math.ceil(W/2);tc.height=Math.ceil(H/2);const t2=tc.getContext('2d',{willReadFrequently:true});

  bt.classList.add('hide');tx.textContent='Uma garrafa na areia...\n(toque para abrir)';

  let stage=0,t0=performance.now(),typed=0,run=true;

  const ease=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,full=END_LINES.join('\n').length,PH=215,PWd=150;

  const go=()=>{const now=performance.now();

    if(stage===0){stage=1;t0=now;tx.textContent='';}

    else if(stage===2){if(typed<full)typed=full;else{stage=3;t0=now;tx.textContent='';}}};

  sec.onpointerdown=go;bt.onclick=e=>{e.stopPropagation();run=false;_v('map');};

  const R=(x,y,w,h,col)=>{o.fillStyle=col;o.fillRect(x,y,w,h);};

  function bottle(open,pk){

    o.save();o.rotate(-.2);R(-72,14,150,30,'rgba(0,0,0,.2)');

    R(-70,-20,120,44,'#8fcdb4');R(50,-9,34,22,'#8fcdb4');R(82,-6,10,16,'#8fcdb4');R(-70,-20,120,4,'#b8ecd4');R(-70,20,120,4,'#6aa890');R(-64,-12,100,4,'#e6fff4');

    if(pk<1){R(-52+pk*60,-12,84,26,'#f5ead0');for(let i=0;i<4;i++)R(-44+pk*60,-6+i*6,64,1,'#b8a888');}

    R(92+open*70,-8-open*30,10,14,'#8a5a30');R(92+open*70,-8-open*30,10,3,'#a87440');o.restore();

  }

  function world(t,S,cx,cy,k){

    o.setTransform(S/Q,0,0,S/Q,(W/2-cx*S)/Q,(H/2-cy*S)/Q);o.imageSmoothingEnabled=false;

    R(-700,-1400,1400,2200,'#e8cf9a');

    for(let i=0;i<900;i++)R(Math.round(-600+hash(i)*1200),Math.round(-1000+hash(i+999)*1500),3,3,i%3?'#d9bf88':'#f3e0b4');

    R(-700,-560,1400,60,'#c9ad7a');R(-700,-640,1400,140+Math.round(Math.sin(t*1.2)*3)*2,'#5ab8d0');R(-700,-760,1400,120,'#3a8ab0');R(-700,-1000,1400,240,'#1c5a8a');

    for(let i=0;i<30;i++)R(-600+i*42,Math.round(-548+Math.sin(t*1.3+i)*7),30,5,'#e8f6fa');

    for(let i=0;i<10;i++)R(-300+i*60,-80-i*14+(i%2)*10,8,8,i%2?'#f5d9c0':'#fff');

    for(let i=0;i<9;i++){R((i%2?10:-14),60-i*32,8,13,'rgba(150,120,70,.6)');}

    R(-33+3*6,-150,6,6,'#d8456a');

    [[3,0],[4,0],[7,0],[8,0],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[9,2],[3,3],[4,3],[5,3],[6,3],[7,3],[8,3],[4,4],[5,4],[6,4],[7,4],[5,5],[6,5]].forEach(([x,y])=>R(-33+x*6,-150+y*6,6,6,y<1&&(x===3||x===8)?'#ff7a9a':'#d8456a'));

    bottle(k.open,k.pk);

    if(k.paper>0){const ph=20+(PH-20)*k.paper;R(-PWd/2+3,25,PWd,ph,'rgba(0,0,0,.22)');R(-PWd/2,22,PWd,ph,'#f6ecd2');R(-PWd/2,22,PWd,3,'#e0d2ae');R(-PWd/2,22+ph-3,PWd,3,'#e0d2ae');}

    o.setTransform(1,0,0,1,0,0);

    c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.fillStyle='#000';c.fillRect(0,0,cv.width,cv.height);c.drawImage(oc,0,0,oc.width,oc.height,0,0,oc.width*Q*dpr,oc.height*Q*dpr);

    // escritas (areia e carta) também em pixel: desenha em baixa resolução e corta o anti-aliasing

    t2.setTransform(1,0,0,1,0,0);t2.clearRect(0,0,tc.width,tc.height);

    t2.setTransform(S/2,0,0,S/2,(W/2-cx*S)/2,(H/2-cy*S)/2);t2.textAlign='center';t2.font='bold 76px "Courier New",monospace';

    t2.fillStyle='#b89458';t2.fillText('TE AMO',3,-193);t2.fillStyle='#fff3d0';t2.fillText('TE AMO',-1,-198);t2.fillStyle='#d6b270';t2.fillText('TE AMO',0,-196);

    if(k.paper>=1){t2.font='bold 8.6px "Courier New",monospace';t2.textAlign='left';t2.fillStyle='#3a2a1a';let n=0,y=40;for(const L of END_LINES){let s='';for(const ch of L){if(n<typed)s+=ch;n++;}n++;t2.fillText(s,-PWd/2+8,y);y+=10.4;}}

    t2.setTransform(1,0,0,1,0,0);const id=t2.getImageData(0,0,tc.width,tc.height),d=id.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>100?255:0;t2.putImageData(id,0,0);

    c.drawImage(tc,0,0,tc.width,tc.height,0,0,tc.width*2*dpr,tc.height*2*dpr);

    c.setTransform(1,0,0,1,0,0);

  }

  (function loop(now){

    if(!run)return;const t=now/1000,el=now-t0;

    if(stage===0)world(t,3.2,0,0,{open:0,pk:1,paper:0});

    else if(stage===1){const u=Math.min(1,el/2200);world(t,3.2,0,u>.5?30:0,{open:Math.min(1,u*2),pk:Math.max(0,u*1.4-.1),paper:Math.max(0,(u-.55)/.45)});if(u>=1){stage=2;t0=now;typed=0;}}

    else if(stage===2){typed=Math.min(full,typed+1);world(t,2.55,0,125,{open:1,pk:0,paper:1});if(typed>=full)tx.textContent='(toque para continuar)';}

    else{const u=Math.min(1,el/5200),e=ease(u);world(t,2.55+(.82-2.55)*e,0,125+(-215-125)*e,{open:1,pk:0,paper:1});

      if(u>=1&&bt.classList.contains('hide')){bt.classList.remove('hide');tx.textContent='Lucas & Letícia · 15/12';}}

    requestAnimationFrame(loop);

  })(performance.now());

}

window.playEnding=playEnding;

}


/* ===== AJUDA ADAPTATIVA: cada nova tentativa na mesma fase fica um pouco mais fácil ===== */
function assistLvl(k){return Math.min(3,Math.max(0,((G.tries||{})[k]||0)-1));}
function countTry(k){G.tries=G.tries||{};G.tries[k]=(G.tries[k]||0)+1;save();}
{
const _sw=startWar,_sv=spawnViking,_sp2=startParty,_sd=startDg;
startWar=function(){countTry('war');_sw();const l=assistLvl('war');War.maxHp+=l;War.hp=War.maxHp;};
spawnViking=function(){_sv();const e=War.enemies[War.enemies.length-1];if(e){e.speed*=(.9-.1*assistLvl('war'));if(e.tank&&e.hp>1){e.hp--;e.maxHp=e.hp;}}};
startParty=function(){countTry('party');_sp2();};
startDg=function(){countTry('dg');_sd();Dg.pl.hp+=2*assistLvl('dg');};
}
/* ===== rever a carta ===== */
{
const _rm=refreshMap;
refreshMap=function(){_rm();const mp=document.getElementById('map');if(G.endSeen&&mp&&!document.getElementById('btn-rever')){const b=document.createElement('button');b.id='btn-rever';b.className='btn sm';b.textContent='♥ REVER CARTA';b.onclick=()=>{SFX.click();playEnding();};mp.appendChild(b);}};
const _os=openSecret;openSecret=function(){_os();const bx=document.querySelector('#sticker-view .sv-btns');if(bx){const b=document.createElement('button');b.className='btn sm';b.textContent='REVER CARTA';b.onclick=()=>{closeSticker();playEnding();};bx.appendChild(b);}};
}
/* ===== música curta por fase ===== */
{
const MUS={kitchen:{bpm:92,w:'triangle',n:[262,330,392,330,294,349,440,349,262,392,523,392,349,294,330,0]},road:{bpm:132,w:'square',n:[110,0,110,165,110,0,147,165,98,0,98,147,110,0,165,196]},war:{bpm:104,w:'sawtooth',n:[110,0,0,131,110,0,147,0,123,0,0,147,131,0,110,0]},party:{bpm:84,w:'triangle',n:[220,0,262,0,233,0,277,0,220,0,208,0,196,0,0,0]},mamu:{bpm:120,w:'square',n:[392,0,523,392,440,0,587,440,392,523,659,523,494,0,392,0]},igreja:{bpm:60,w:'sine',n:[523,0,0,0,392,0,0,0,440,0,0,0,330,0,0,0]},dg:{bpm:140,w:'sawtooth',n:[147,0,147,175,147,0,196,175,131,0,131,165,131,0,175,196]}};
let _mt=null;const _v3=view;
view=function(id){clearInterval(_mt);_mt=null;const s=MUS[id];if(s&&G.musicOn!==false){let i=0;_mt=setInterval(()=>{const f=s.n[i++%s.n.length];if(f)try{SFX.tone(f,.2,s.w,.02);}catch(e){}},30000/s.bpm);}_v3(id);};
}
