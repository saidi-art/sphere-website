/* Sphere staging interactions: REC illustration, interface preview, demo captions, Framing card. */
var SP_ANIM=(function(){var s=document.currentScript&&document.currentScript.src;return s?new URL('../anim/',s).href:'assets/anim/';})();
(function(){
  var r=document.getElementById('rec-speed'); if(!r) return;
  var lab=document.getElementById('rec-speed-label'), note=document.getElementById('rec-speed-note');
  function upd(){
    var v=parseInt(r.value,10);
    lab.textContent='Speed '+v;
    note.textContent = v===0 ? 'Speed 0: you scroll yourself; recording keeps running.'
      : v===10 ? 'Speed 10: the app\u2019s own tip for long scroll threads. Slower scrolling means longer processing.'
      : 'Drag the thumb to set the pace while recording continues.';
  }
  r.addEventListener('input',upd); upd();
  var p=document.getElementById('rec-pause'), paused=false;
  p.addEventListener('click',function(){ paused=!paused; p.textContent=paused?'Resume':'Pause';
    note.textContent=paused?'One deliberate tap pauses or resumes scrolling and recording together.':note.textContent; });
})();
(function(){
if(!document.getElementById('recx'))return;
// ---------- shared ----------
var now=new Date(),yr=now.getFullYear();
var doy=Math.round((new Date(yr,now.getMonth(),now.getDate())-new Date(yr,0,1))/864e5)+1;
var hue=(doy*137.50776)%360;
var nh=function(h){return (((h%360)+360)%360).toFixed(1);};
var ok=function(l,c,h){return 'oklch('+l+' '+c+' '+nh(h)+')';};
var ball=function(h){return 'radial-gradient(circle at 35% 30%,'+ok(0.93,0.07,h)+' 0%,'+ok(0.72,0.16,h)+' 45%,'+ok(0.52,0.13,h)+' 100%)';};

// ---------- REC (board C) ----------
var REC_BASE=[['Mira','Measured the wall again: 3.4 m from the window to the corner, so the long run of cabinets fits if we lose the narrow shelf.'],['Tom','Fine by me. Can the tiles go up to the ceiling behind the hob, or only to the extractor? The quote assumed the extractor.'],['Mira','Up to the ceiling looks calmer. It adds about two boxes. I asked the shop to hold the matte green ones until Friday.'],['Tom','Then the electrician should come before the tiler, not after. Sockets move 20 cm left, plus one by the window.'],['Mira','Agreed. Order is: electrics, plaster, tiles, worktop. The worktop needs templating once the cabinets are fixed.'],['Tom','Templating is a separate visit, about a week before fitting. I will ask whether they can do a Saturday.'],['Mira','Budget check: cabinets and worktop are within the plan, tiles slightly over, lighting not priced yet.'],['Tom','Let us keep the pendant we already have and add strip lights under the wall units. Cheaper and easier to clean.'],['Mira','Good. Sink stays where it is so the plumbing does not move. That saves a day and a lot of dust.'],['Tom','Dates: electrics on the 3rd, plaster dries over the weekend, tiles from the 8th. Worktop the week after.'],['Mira','I will write all of this on the fridge too. And we need somewhere to cook for two weeks: the camping stove?'],['Tom','Camping stove on the balcony, kettle in the living room. We have survived worse. Sending the tile order now.']];
var rS={phase:'rec',speed:5,paused:false,offset:0};
var $=function(id){return document.getElementById(id);};
var msgsEl=$('recx-msgs');
if(msgsEl){
  var loopH=REC_BASE.length*84;
  msgsEl.innerHTML=REC_BASE.concat(REC_BASE).map(function(m,i){return '<div style="display:flex;justify-content:'+(m[0]==='Tom'?'flex-end':'flex-start')+'"><div class="recx-m'+(m[0]==='Tom'?' them':'')+'"><b>'+m[0]+'</b>'+m[1]+'</div></div>';}).join('');
  $('recx-lines').innerHTML=REC_BASE.slice(0,9).map(function(m){return '<span><b>'+m[0]+':</b> '+m[1]+'</span>';}).join('');
  var STEPS=['Long-press the sphere, choose REC','Sphere explains, then Android asks for consent','Recording starts; auto-scroll is already running','Set the pace on the speed bar, 0 to 10','Finish with one tap, or Done on the bar','Processing, as its own step','The words, kept as text'];
  function recRender(){
    var active=rS.phase==='rec'?[3,4]:rS.phase==='proc'?[6]:[7];
    var done=rS.phase==='rec'?2:rS.phase==='proc'?5:6;
    $('recx-steps').innerHTML=STEPS.map(function(t,i){var n=i+1;return '<li class="'+(active.indexOf(n)>=0?'on':'')+'">'+t+'</li>';}).join('');
    $('recx-bar').hidden=$('recx-pill').hidden=$('recx-ball').hidden=(rS.phase!=='rec');
    $('recx-proc').hidden=(rS.phase!=='proc');
    $('recx-text').hidden=(rS.phase!=='text');
    var manual=rS.phase==='rec'&&rS.speed===0;
    $('recx-manual').hidden=!manual;
    $('recx-chip').textContent=rS.paused?'Paused':'Recording';
    $('recx-chip').classList.toggle('paused',rS.paused);
    $('recx-num').textContent=rS.speed;
    $('recx-num-l').textContent='speed, 0 to 10'+(rS.paused?' \u00b7 paused':'');
    var b=$('recx-btns');
    if(rS.phase==='rec'){b.innerHTML='';var p=document.createElement('button');p.type='button';p.textContent=rS.paused?'Resume':'Pause';p.onclick=function(){rS.paused=!rS.paused;recApply();recRender();};b.appendChild(p);
      if(manual){[['\u2191',-84],['\u2193',84]].forEach(function(d){var sb=document.createElement('button');sb.type='button';sb.textContent=d[0];sb.setAttribute('aria-label',d[0]==='\u2191'?'Scroll the thread up':'Scroll the thread down');sb.onclick=function(){rS.offset+=d[1];recApply();};b.appendChild(sb);});}}
    else if(rS.phase==='proc'){b.innerHTML='<button type="button" class="wide" id="recx-next">See the result</button>';$('recx-next').onclick=function(){rS.phase='text';recRender();};}
    else{b.innerHTML='<button type="button" class="wide" id="recx-again">Start again</button>';$('recx-again').onclick=function(){rS.phase='rec';rS.speed=5;rS.paused=false;rS.offset=0;$('recx-speed').value=5;recRender();recApply();};}
    recApply();
  }
  function recApply(){
    var sh=((rS.offset%loopH)+loopH)%loopH;
    $('recx-msgs').style.transform='translateY(-'+sh.toFixed(1)+'px)';
    var pct=rS.speed/10;
    $('recx-fill').style.width='calc((100% - 48px) * '+pct+' + 24px)';
    $('recx-thumb').style.left='calc((100% - 48px) * '+pct+')';
    $('recx-thumb').classList.toggle('paused',rS.paused);
  }
  setInterval(function(){if(rS.phase==='rec'&&!rS.paused&&rS.speed>0){rS.offset+=rS.speed*0.9;recApply();}},40);
  $('recx-speed').addEventListener('input',function(){rS.speed=Number(this.value);recRender();});
  var rDown=null;
  $('recx-speed').addEventListener('pointerdown',function(e){rDown={x:e.clientX,v:rS.speed};});
  $('recx-speed').addEventListener('pointerup',function(e){
    var d=rDown;rDown=null;
    if(!d||Math.abs(e.clientX-d.x)>5||rS.speed!==d.v)return;
    var r=this.getBoundingClientRect();
    var cx=r.left+(r.width-48)*(rS.speed/10)+24;
    if(Math.abs(e.clientX-cx)<=26){rS.paused=!rS.paused;recRender();}
  });
  $('recx-scroll').addEventListener('wheel',function(e){if(rS.phase==='rec'&&rS.speed===0){rS.offset+=e.deltaY*0.6;recApply();e.preventDefault();}},{passive:false});
  $('recx-done').onclick=function(){rS.phase='proc';recRender();};
  $('recx-cancel').onclick=function(){rS.phase='rec';rS.paused=false;rS.offset=0;recRender();recApply();};
  recRender();
}

// ---------- Meet the interface (board F) ----------
var I_BASE=['Can you send the tile sizes again?','Sure: 10 by 30, matte, laid in a straight stack.','And the grout colour?','Warm grey, the sample on the left.','Electrician is booked for the 3rd.','Then plaster, then tiles from the 8th.','Worktop templating once the cabinets are in.','I will ask about a Saturday visit.','Keep the old pendant light?','Yes, plus strips under the wall units.','Sink stays where it is.','Good, no new plumbing.','Camping stove on the balcony for two weeks?','We have survived worse.'];
var ui=$('ui-sphere');
if(ui){
  var iS={theme:'night',mode:'idle',toast:'',offset:0,held:false,count:0};
  var loopI=I_BASE.length*48;
  var LM={idle:['The sphere','It floats over your other apps and carries your initial. Park it anywhere. In Day it takes the day\u2019s colour; in Night desk it is emerald glass and brass.',['Sphere','Initial','Glow']],popup:['After a capture','After a capture, four quick actions appear, including Text and Open. Your result is one tap away.',['Image','Text','Open','Share']],
framing:['The framing card','Framing drafts a short message from the capture. Pick a length, read it, then Accept & Copy saves it in the project. Framing uses Sphere Cloud, and asks before it first sends anything.',['Brief','Standard','Detailed','Accept & Copy']],tools:['The tools','Press and hold, and the tools open around the sphere: settings, Rescue, REC and Auto-scroll, with Close beneath. Pick one.',['Settings','Rescue','REC','Auto-scroll','Close']],rec:['REC is running','The speed bar sets the pace from 0 to 10; its oval thumb pauses and resumes. The Cancel/Done bar finishes, or tap the sphere once.',['Speed bar','Pause thumb','Cancel/Done bar']],rescue:['Rescue is running','Sphere heads back toward the top of the chat and captures its way down while you do something else. Done or Cancel stays in reach.',['Cancel/Done bar']],scroll:['Auto-scroll is running','The page scrolls for you, for reading. Nothing is captured. Tap the sphere once to stop.',['Speed bar']]};
  var gold='radial-gradient(circle at 35% 30%,#FBEBC0 0%,#E9C878 45%,#B8924A 100%)';
  var emer='radial-gradient(circle at 35% 30%,#4FC994 0%,#17865A 45%,#0A4D33 100%)';
  var nightBall='radial-gradient(circle at 34% 28%,#A8F2CF 0%,#1C9A68 38%,#05291B 100%)';
  $('ui-msgs').innerHTML=I_BASE.concat(I_BASE).map(function(t,i){return '<div style="display:flex;justify-content:'+(i%2?'flex-end':'flex-start')+'"><div class="ui-m" id="um'+i+'">'+t+'</div></div>';}).join('');
  function say(t){clearTimeout(say.t);$('ui-toast').textContent=t;$('ui-toast').hidden=false;clearTimeout(say.x);say.x=setTimeout(function(){$('ui-toast').hidden=true;},1900);}
  function setMode(m){clearTimeout(setMode.p);iS.mode=m;if(m==='framing'&&iS.flen==null)iS.flen=1;uiRender();if(m==='popup')setMode.p=setTimeout(function(){if(iS.mode==='popup')setMode('framing');},2600);else if(m==='framing')setMode.p=setTimeout(function(){if(iS.mode==='framing')setMode('idle');},2600);}
  function taps(n){var m=iS.mode;var running=m==='rec'||m==='rescue'||m==='scroll';
    if(running){if(n===1){setMode('idle');say('Done. Saved to Download/Sphere.');}else{setMode('idle');say('Cancelled. Nothing kept.');}return;}
    if(m==='framing'){setMode('idle');return;}
    if(m==='tools'){setMode('idle');return;}
    if(n>=2){setMode('popup');return;}
    say('A single tap does nothing, on purpose.');}
  function uiRender(){
    var night=iS.theme==='night',m=iS.mode,running=m==='rec'||m==='rescue'||m==='scroll';
    var scr=$('ui-screen');scr.style.background=night?'#151816':'#F4F2F6';
    for(var i=0;i<I_BASE.length*2;i++){var el=$('um'+i);if(el){el.style.background=night?(i%2?'#2A2F2C':'#1E2220'):(i%2?'#E7E3EA':'#FFFFFF');el.style.color=night?'#E9E4DA':'#1d1c1e';}}
    $('ui-glow').style.background=night?'radial-gradient(circle,rgba(232,184,106,.26) 0%,rgba(232,184,106,0) 65%)':'radial-gradient(circle,'+ok(0.8,0.12,hue)+' 0%,rgba(255,255,255,0) 65%)';
    var sb=$('ui-sphere');sb.style.background=night?nightBall:ball(hue);sb.style.border=night?'3px solid #C9A45C':'1.5px solid '+ok(0.62,0.12,hue);sb.style.boxShadow=night?'0 0 24px 6px rgba(232,184,106,.28), inset -6px -8px 14px rgba(0,0,0,.4)':'0 0 22px 6px '+ok(0.8,0.12,hue)+' / .45, inset -6px -8px 14px rgba(0,0,0,.15)';
    sb.setAttribute('aria-label',running?'Sphere: tap once for Done, twice for Cancel':'Sphere: double-tap to capture, press and hold for tools');
    $('ui-letter').style.color=night?'#D9B56E':ok(0.4,0.12,hue);
    var rim=night?'#C9A45C':'rgba(29,28,30,.12)';
    var tools=$('ui-tools');
    if(m==='tools'){
      var mk=function(l,t,bg,ic,fn){return '<button type="button" class="ui-tool ui-pop ui-btn" data-fn="'+fn+'" aria-label="'+l+'" style="left:'+t[0]+'px;top:'+t[1]+'px;width:'+t[2]+'px;height:'+t[3]+'px;border:2px solid '+rim+';background:'+bg+'">'+ic+'</button>';};
      var icSet='<svg width="16" height="16" viewBox="0 0 16 16"><path d="M2 5 H14 M2 11 H14" stroke="#2A2418" stroke-width="1.6" stroke-linecap="round"/><circle cx="10" cy="5" r="2.2" fill="currentColor" stroke="#2A2418" stroke-width="1.6"/><circle cx="6" cy="11" r="2.2" fill="currentColor" stroke="#2A2418" stroke-width="1.6"/></svg>';
      var icRes='<svg width="18" height="18" viewBox="0 0 16 16"><path d="M3 2.5 H13 M8 14 V5.5 M4.5 9 L8 5.5 L11.5 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      var icRec='<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#FFFFFF" stroke="#2A2418" stroke-width="1.2"/><circle cx="10" cy="10" r="4.6" fill="#E0353B"/></svg>';
      var icScr='<svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 3.5 L8 7.5 L12 3.5 M4 8.5 L8 12.5 L12 8.5" fill="none" stroke="#2A2418" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      var icX='<svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 3 L11 11 M11 3 L3 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
      tools.innerHTML=mk('Settings',[176,196,40,32],night?gold:'#FFFFFF',night?'#B8924A':'#FFFFFF','noop')
        +mk('Rescue chat',[150,246,62,50],night?emer:ball(hue+120),night?'#FFFFFF':'#1d1c1e','rescue')
        +mk('REC, screen recording',[168,314,50,40],night?gold:ball(hue+300),'#FFFFFF','rec')
        +mk('Auto-scroll',[206,374,50,40],night?gold:ball(hue+240),'#FFFFFF','scroll')
        +mk('Close',[254,318,40,32],night?'#1E1E1C':'#FFFFFF',night?'#F3EBDD':'#1d1c1e','close');
      tools.hidden=false;
    }else{tools.hidden=true;tools.innerHTML='';}
    var pop=$('ui-popup');
    if(m==='popup'){
      var miBg=night?gold:ball(hue+180,0,0);miBg=night?gold:ok(0.88,0.07,hue+180);
      var mk2=function(t,ic){return '<button type="button" class="ui-mini ui-pop ui-btn" tabindex="-1" aria-label="'+t+'" style="left:'+t[1]+'px;top:'+t[2]+'px;width:40px;height:32px;border:2px solid '+(night?'#C9A45C':'rgba(29,28,30,.1)')+';background:'+miBg+'">'+ic+'</button>';};
      var i1='<svg width="16" height="16" viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="1.5" fill="none" stroke="#2A2418" stroke-width="1.5"/><path d="M3 12 L6.5 8 L9 10.5 L11 8.5 L13 11" fill="none" stroke="#2A2418" stroke-width="1.5" stroke-linejoin="round"/></svg>';
      var i2='<svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 4.5 H13 M3 8 H13 M3 11.5 H10" stroke="#2A2418" stroke-width="1.6" stroke-linecap="round"/></svg>';
      var i3='<svg width="16" height="16" viewBox="0 0 16 16"><path d="M7 3 H3.5 A1 1 0 0 0 2.5 4 V12.5 A1 1 0 0 0 3.5 13.5 H12 A1 1 0 0 0 13 12.5 V9 M9 2.5 H13.5 V7 M13.5 2.5 L7.5 8.5" fill="none" stroke="#2A2418" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      var i4='<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="4" cy="8" r="2" fill="#2A2418"/><circle cx="12" cy="3.5" r="2" fill="#2A2418"/><circle cx="12" cy="12.5" r="2" fill="#2A2418"/><path d="M5.8 7 L10.2 4.5 M5.8 9 L10.2 11.5" stroke="#2A2418" stroke-width="1.4"/></svg>';
      pop.innerHTML=mk2('Image',[214,200],0,i1)+mk2('Text',[186,246],0,i2)+mk2('Open',[180,296],0,i3)+mk2('Share',[204,346],0,i4);
      pop.hidden=false;
    }else{pop.hidden=true;pop.innerHTML='';}
    var fc=$('ui-framing');
    if(m==='framing'){
      var LEN=['Brief','Standard','Detailed','Comprehensive'];
      var MSG='Confirm the kitchen plan. Electrician on the 3rd, then plaster, then tiles from the 9th. Tiles are 10 by 30, matte, in a straight stack, with warm grey grout.';
      var dots='';for(var d=0;d<4;d++){dots+='<span style="width:'+(d===iS.flen?7:5)+'px;height:'+(d===iS.flen?7:5)+'px;border-radius:50%;background:'+(d===iS.flen?(night?'#D9B56E':'#17865A'):(night?'#575043':'#D8D3DE'))+'"></span>';}
      var step=function(l,fn){return '<button type="button" class="ui-btn" data-fn="'+fn+'" aria-label="'+l+'" style="width:24px;height:24px;border-radius:50%;border:1.5px solid '+(night?'#C9A45C':'rgba(29,28,30,.22)')+';background:transparent;color:inherit;font-size:14px;line-height:1;cursor:pointer;padding:0">'+(fn==='f-plus'?'+':'&minus;')+'</button>';};
      fc.innerHTML='<div style="position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);width:238px;border-radius:18px;padding:13px 14px 12px;box-sizing:border-box;background:'+(night?'#1E2220':'#FFFFFF')+';border:'+(night?'2px solid #C9A45C':'1.5px solid rgba(29,28,30,.12)')+';box-shadow:0 16px 34px rgba(0,0,0,'+(night?'.5':'.18')+');font-size:11.5px;line-height:1.5;color:'+(night?'#E9E4DA':'#1d1c1e')+';text-align:left">'
        +'<div style="display:flex;align-items:center;gap:6px;margin-bottom:7px"><span style="font-weight:700;font-size:10px;letter-spacing:.6px;text-transform:uppercase;color:'+(night?'#D9B56E':'#17865A')+'">Framing</span><span style="margin-left:auto;font-size:10px;padding:2px 8px;border-radius:9px;background:'+(night?'#2A2F2C':'#F0EDE3')+';color:'+(night?'#BFB9AD':'#6B675F')+'">Kitchen plans</span></div>'
        +'<div style="margin:0 0 9px">'+MSG+'</div>'
        +'<div style="display:flex;align-items:center;gap:7px;margin:0 0 9px">'+step('Shorter framing','f-minus')+'<span style="display:flex;align-items:center;gap:3px">'+dots+'</span><span style="font-size:10.5px;font-weight:600">'+LEN[iS.flen]+'</span>'+step('Longer framing','f-plus')+'</div>'
        +'<button type="button" class="ui-btn" data-fn="f-copy" style="display:block;width:100%;padding:9px 0;border:none;border-radius:999px;background:'+(night?'linear-gradient(90deg,#B8924A,#E3C27E)':'#1d1c1e')+';color:'+(night?'#1d1c1e':'#FFFFFF')+';font-weight:700;font-size:12px;cursor:pointer">Accept &amp; Copy</button>'
        +'<div style="display:flex;justify-content:center;margin-top:8px"><button type="button" class="ui-btn" data-fn="f-again" aria-label="Read again" style="width:26px;height:26px;border-radius:50%;border:1.5px solid '+(night?'#C9A45C':'rgba(29,28,30,.22)')+';background:transparent;color:inherit;cursor:pointer;padding:0;font-size:13px">&#8635;</button></div>'
        +'</div>';
      fc.hidden=false;
    }else{fc.hidden=true;fc.innerHTML='';}
    $('ui-bar').hidden=!(m==='rec'||m==='scroll');
    var recC=ok(0.66,0.17,hue+300);
    $('ui-barfill').style.background=night?'linear-gradient(90deg,#8C6B33,#E3C27E)':recC;
    var bar=$('ui-bar').querySelector('.ui-bar');bar.style.background=night?'#1A1714':'rgba(255,255,255,.94)';bar.style.border='1.5px solid '+rim;
    var th=$('ui-thumb2');th.style.background=night?emer:ball(hue+300);th.style.border='2px solid '+rim;th.style.boxShadow='0 0 16px '+(night?'rgba(232,184,106,.45)':'rgba(0,0,0,.15)');
    $('ui-pill').hidden=!(m==='rec'||m==='rescue');
    var pill=m==='rec'?['REC','recording','#E0353B']:['Rescue chat','auto-scrolling','#E9A23B'];
    $('ui-pill-t').textContent=pill[0];$('ui-pill-s').textContent=pill[1];$('ui-pill-dot').style.background=pill[2];
    var lg=LM[m]||LM.idle;
    $('ui-leg-t').textContent=lg[0];$('ui-leg-x').textContent=lg[1];
    $('ui-parts').innerHTML=lg[2].map(function(nm){return '<span>'+nm+'</span>';}).join('');
    $('ui-night').setAttribute('aria-pressed',night?'true':'false');$('ui-day').setAttribute('aria-pressed',night?'false':'true');
    $('ui-night').style.cssText=night?'background:#1d1c1e;color:#F3EBDD;border-color:#1d1c1e':'background:#fff;color:#1d1c1e;border-color:#C9C4CC';
    $('ui-day').style.cssText=night?'background:#fff;color:#1d1c1e;border-color:#C9C4CC':'background:#1d1c1e;color:#fff;border-color:#1d1c1e';
  }
  setInterval(function(){if(iS.mode==='rec'||iS.mode==='rescue'||iS.mode==='scroll'){iS.offset+=2.2;var sh=((iS.offset%loopI)+loopI)%loopI;$('ui-msgs').style.transform='translateY(-'+sh.toFixed(1)+'px);';$('ui-msgs').style.transform='translateY(-'+sh.toFixed(1)+'px)';}},40);
  ui.addEventListener('pointerdown',function(){iS.held=false;clearTimeout(ui.hT);ui.hT=setTimeout(function(){iS.held=true;setMode('tools');},500);});
  ui.addEventListener('pointerup',function(){clearTimeout(ui.hT);});
  ui.addEventListener('pointerleave',function(){clearTimeout(ui.hT);});
  ui.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('button'))return;if(iS.held){iS.held=false;return;}iS.count=(iS.count||0)+1;clearTimeout(ui.tT);ui.tT=setTimeout(function(){var n=iS.count;iS.count=0;taps(n);},320);});
  ui.addEventListener('contextmenu',function(e){e.preventDefault();});
  $('ui-double').onclick=function(){taps(2);};
  $('ui-hold').onclick=function(){setMode('tools');};
  $('ui-reset').onclick=function(){iS.offset=0;setMode('idle');};
  $('ui-night').onclick=function(){iS.theme='night';uiRender();};
  $('ui-day').onclick=function(){iS.theme='day';uiRender();};
  $('ui-screen').addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;var fn=t.getAttribute('data-fn');if(!fn)return;
    if(fn==='f-copy')say('Framing saved to project.');
    else if(fn==='f-again')say('Reading the capture again.');
    else if(fn==='f-minus'||fn==='f-plus'){iS.flen=Math.max(0,Math.min(3,iS.flen+(fn==='f-plus'?1:-1)));uiRender();}
    if(fn==='noop')say('Settings live in the app.');
    else if(fn==='close')setMode('idle');
    else setMode(fn);});
  $('ui-done').onclick=function(){taps(1);};
  $('ui-cancel').onclick=function(){taps(2);};
  uiRender();
}
})();
(function(){
  var vids=[].slice.call(document.querySelectorAll('.df-vid'));if(!vids.length)return;
  var rmMotion=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('IntersectionObserver' in window && vids.length){
    var vio=new IntersectionObserver(function(es){es.forEach(function(en){var v=en.target;if(!v)return;
      if(en.isIntersecting&&!rmMotion){v.play().catch(function(){});}else{v.pause();}});},{threshold:.25});
    vids.forEach(function(v){vio.observe(v);});
  }
})();
(function(){
  var V=[].slice.call(document.querySelectorAll('video.df-vid[data-demo-id]'));
  if(!V.length)return;
  fetch(SP_ANIM+'sphere-demo-strings.'+(document.documentElement.getAttribute('lang')||'en')+'.json').then(function(r){return r.ok?r.json():null;}).then(function(j){
    if(!j||!j.demos)return;
    var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    var bt=(j.shared&&j.shared.badge_faster)||'Shown faster than real time';
    V.forEach(function(v){
      var d=j.demos[v.getAttribute('data-demo-id')]; if(!d)return;
      if(d.alt)v.setAttribute('aria-label',d.alt);
      var box=v.parentNode;
      var cap=box.querySelector('.df-cap'),badge=box.querySelector('.df-faster');
      if(rm){
        if(cap)cap.parentNode.removeChild(cap);
        if(badge)badge.parentNode.removeChild(badge);
        var ul=document.createElement('ul');ul.className='df-steps';
        (d.steps||[]).forEach(function(s){var t=s.text||'';if(t.indexOf('{{')===0)return;var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
        box.appendChild(ul);
        return;
      }
      if(!cap)return;
      if(badge)badge.textContent=bt;
      function tick(){
        var t=v.currentTime||0,txt='',fast=false;
        (d.steps||[]).forEach(function(s){var st=s.text||'';if(st.indexOf('{{')===0)return;if(t>=s.start&&t<s.end)txt=st;});
        (d.faster||[]).forEach(function(f){if(t>=f[0]&&t<f[1])fast=true;});
        if(cap.textContent!==txt)cap.textContent=txt;
        if(badge)badge.hidden=!fast;
      }
      v.addEventListener('timeupdate',tick);
      v.addEventListener('seeked',tick);
      tick();
    });
  }).catch(function(){});
})();
(function(){
if(!document.getElementById('frx-text'))return;
  var FRX=["Write a short message to Omar that quotes the landlord's exact words about the deposit and says the keys go back on Friday.", "Draft a reply to Omar, who asked for the landlord's exact words about the deposit. Quote them as captured: “The deposit will be returned in full next week.” Then add that the keys go back on Friday. Keep the message short and friendly.", "Goal: Write a message to Omar that gives him the landlord's exact words about the deposit and the day the keys go back.\nContext: The capture is a group chat called Kitchen chat, filed in the Home move project. Maya reports the landlord's reply: “The deposit will be returned in full next week.” Omar asks for the exact words. Maya adds that the keys go back on Friday. The capture does not show the payment day or a time for the keys.\nDo: 1. Open with the good news about the deposit. 2. Quote the landlord's sentence exactly, in quotation marks. 3. Say that the keys go back on Friday. 4. Suggested: offer to ask the landlord which day the deposit will be paid.\nReturn: One message of two to four sentences, friendly in tone and ready to send.\nName any detail that conflicts with what you know of this project, and ask before acting.", "Goal:\nWrite a message to Omar that gives him the landlord's exact words about the deposit and the day the keys go back.\n\nBackground:\nFrom the project brief: Home move covers leaving the flat. An earlier capture in this project, “Landlord email — keys”, is about returning the keys.\n\nWhat the capture shows:\n- The capture is a group chat called Kitchen chat.\n- Maya reports the landlord's reply: “The deposit will be returned in full next week.”\n- Omar asks for the exact words.\n- Maya adds that the keys go back on Friday.\n\nWhat to do:\n1. Open with the good news: the deposit comes back in full.\n2. Quote the landlord's sentence exactly, in quotation marks.\n3. Say that the keys go back on Friday.\n4. Check the Friday date against the earlier email about the keys. If they differ, tell me before you write the message.\n\nSuggested by Sphere (not in the capture):\n- Offer to ask the landlord which day the deposit will be paid, because “next week” is not a date.\n- Suggest taking photos of the flat before the keys go back, in case there is a question about its condition later.\n- Ask Omar to keep the landlord's reply until the deposit arrives.\n\nConstraints:\n- Do not change or shorten the landlord's words.\n- Do not give a payment day, an amount or a time for the keys. The capture shows none of them.\n- Keep the suggestions separate from what the landlord said.\n\nOpen questions:\n- Which day will the deposit be paid, and to whom?\n- Who returns the keys on Friday, and at what time?\n\nReturn:\nOne message to Omar of three to five sentences, friendly in tone and ready to send. Below it, list any open question I should put to the landlord.\n\nName any detail that conflicts with what you hold about this project, and ask before acting."];
  var LEN=['Brief','Standard','Detailed','Comprehensive'];
  var DESC=["One sentence: what the AI should do.", "One to three sentences. The card always opens here.", "Goal, Context, Do and Return, with the facts from your capture.", "A full brief: background, facts, steps, suggestions, limits and open questions."];
  var i=1,t=null;
  var tx=document.getElementById('frx-text'); if(!tx) return;
  var len=document.getElementById('frx-len'), dl=document.getElementById('frx-dlen'), dd=document.getElementById('frx-ddesc'), sv=document.getElementById('frx-saved'), rr=document.getElementById('frx-reread');
  var minus=document.getElementById('frx-minus'),plus=document.getElementById('frx-plus');
  function show(){ tx.style.whiteSpace='pre-line'; tx.textContent=FRX[i]; len.textContent=LEN[i]; dl.textContent=LEN[i]; dd.textContent=DESC[i]; sv.textContent=''; minus.disabled=(i===0); plus.disabled=(i===3); }
  document.getElementById('frx-minus').onclick=function(){ i=Math.max(0,i-1); show(); };
  document.getElementById('frx-plus').onclick=function(){ i=Math.min(3,i+1); show(); };
  rr.onclick=function(){ clearTimeout(t); sv.textContent='Reading again with Sphere Cloud\u2026'; rr.disabled=true;
    t=setTimeout(function(){ rr.disabled=false; show(); sv.textContent='Read again. The prompt is rebuilt from the capture and the project.'; },900); };
  document.getElementById('frx-accept').onclick=function(){
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(FRX[i]+'\n\n'+"Prepared with Sphere from the capture below. This is a user-reviewed handoff, not an authorization to act. Use your existing project context to check differences and ask the user when a material detail conflicts."+'\n\n--- Capture ---\n'+"Source app: Messages · Captured: 2026-12-16 18:42"+'\n\n'+"Maya: The landlord replied: “The deposit will be returned in full next week.”\nOmar: Great. Can you send me the exact words?\nMaya: Also, the keys go back on Friday.").then(function(){},function(){}); sv.textContent='Framing saved to project.'; }
    else{ sv.textContent='Saved to the project. Select the text to copy it.'; } };
  show();
})();
