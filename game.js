'use strict';
/* ════════════════════════════════════════════════════
   ТАБЛИЦА ШУЛЬТЕ — SVG-board edition
   Board viewBox: 800×500
   All 99 numbers placed at exact SVG coordinates
   Hit zones are transparent <rect> overlays on each number
   ════════════════════════════════════════════════════ */

/* ── Координаты центров всех 99 чисел (viewBox 800×500) ── */
var COORDS = {
  1: {x:350,y:92},   2: {x:148,y:144},  3: {x:564,y:400},  4: {x:270,y:450},
  5: {x:546,y:18},   6: {x:388,y:34},   7: {x:730,y:462},  8: {x:488,y:440},
  9: {x:190,y:215},  10:{x:438,y:222},  11:{x:718,y:18},   12:{x:280,y:52},
  13:{x:488,y:476},  14:{x:190,y:162},  15:{x:640,y:78},   16:{x:528,y:440},
  17:{x:64,y:484},   18:{x:254,y:378},  19:{x:568,y:440},  20:{x:640,y:18},
  21:{x:42,y:50},    22:{x:258,y:172},  23:{x:128,y:390},  24:{x:528,y:476},
  25:{x:156,y:440},  26:{x:478,y:52},   27:{x:608,y:440},  28:{x:450,y:264},
  29:{x:718,y:78},   30:{x:608,y:18},   31:{x:568,y:476},  32:{x:190,y:56},
  33:{x:380,y:248},  34:{x:718,y:190},  35:{x:488,y:372},  36:{x:240,y:424},
  37:{x:338,y:256},  38:{x:42,y:136},   39:{x:250,y:268},  40:{x:464,y:264},
  41:{x:504,y:264},  42:{x:504,y:294},  43:{x:648,y:476},  44:{x:240,y:488},
  45:{x:378,y:398},  46:{x:400,y:172},  47:{x:72,y:22},    48:{x:576,y:18},
  49:{x:632,y:400},  50:{x:298,y:222},  51:{x:608,y:476},  52:{x:368,y:70},
  53:{x:340,y:440},  54:{x:378,y:484},  55:{x:64,y:440},   56:{x:190,y:22},
  57:{x:26,y:220},   58:{x:648,y:476},  59:{x:464,y:140},  60:{x:688,y:476},
  61:{x:286,y:88},   62:{x:464,y:234},  63:{x:64,y:384},   64:{x:638,y:254},
  65:{x:620,y:32},   66:{x:390,y:210},  67:{x:328,y:294},  68:{x:416,y:440},
  69:{x:672,y:78},   70:{x:730,y:410},  71:{x:28,y:278},   72:{x:236,y:88},
  73:{x:250,y:326},  74:{x:402,y:92},   75:{x:422,y:256},  76:{x:340,y:480},
  77:{x:418,y:294},  78:{x:190,y:86},   79:{x:598,y:126},  80:{x:302,y:260},
  81:{x:182,y:480},  82:{x:82,y:74},    83:{x:638,y:126},  84:{x:598,y:158},
  85:{x:638,y:158},  86:{x:26,y:78},    87:{x:740,y:116},  88:{x:64,y:248},
  89:{x:52,y:100},   90:{x:340,y:222},  91:{x:504,y:140},  92:{x:558,y:190},
  93:{x:598,y:190},  94:{x:558,y:222},  95:{x:598,y:222},  96:{x:638,y:222},
  97:{x:678,y:222},  98:{x:558,y:254},  99:{x:598,y:254}
};

/* ── SVG board markup ── */
var BOARD_SVG = '<svg id="svgboard" viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">'
+'<defs><style>'
+'.n{font-family:"Arial Black",Arial,sans-serif;font-weight:900;text-anchor:middle;dominant-baseline:central;fill:#1a1a1a}'
+'.s11{font-size:11px}.s13{font-size:13px}.s15{font-size:15px}.s17{font-size:17px}'
+'.s19{font-size:19px}.s22{font-size:22px}.s26{font-size:26px}.s30{font-size:30px}'
+'.s36{font-size:36px}.s44{font-size:44px}.s54{font-size:54px}'
+'.st{stroke:#888;stroke-width:0.8}'
+'</style></defs>'

/* backgrounds */
+'<rect width="800" height="500" fill="#e0dac8"/>'
+'<ellipse cx="82" cy="82" rx="80" ry="78" fill="#f0ead8" class="st"/>'
+'<polygon points="0,0 46,0 0,58" fill="#c0d8a8" class="st"/>'
+'<rect x="164" y="0" width="52" height="230" fill="#d4b8ec" class="st"/>'
+'<rect x="216" y="0" width="130" height="104" fill="#f2c0c8" class="st"/>'
+'<rect x="346" y="0" width="82" height="104" fill="#f8f4ec" class="st"/>'
+'<rect x="428" y="0" width="102" height="104" fill="#b8d8a8" class="st"/>'
+'<rect x="530" y="0" width="270" height="56" fill="#c8783c" class="st"/>'
+'<rect x="530" y="56" width="270" height="48" fill="#f0e0d0" class="st"/>'
+'<ellipse cx="82" cy="252" rx="78" ry="162" fill="#ede8da" class="st"/>'
+'<rect x="216" y="104" width="212" height="228" fill="#f0ead8" class="st"/>'
+'<ellipse cx="380" cy="252" rx="94" ry="94" fill="#f0d888" class="st"/>'
+'<rect x="428" y="104" width="102" height="228" fill="#e8e2d4" class="st"/>'
+'<rect x="530" y="104" width="176" height="228" fill="#cce0c0" class="st"/>'
+'<rect x="706" y="104" width="94" height="228" fill="#e4e8dc" class="st"/>'
+'<path d="M706,104 Q800,150 800,252 Q800,354 706,332 L706,104 Z" fill="#e8f0e0" class="st"/>'
+'<polygon points="0,332 0,500 86,500" fill="#f0c878" class="st"/>'
+'<polygon points="0,332 86,500 172,500" fill="#e8a870" class="st"/>'
+'<polygon points="0,332 172,500 164,332" fill="#c8d8a8" class="st"/>'
+'<rect x="164" y="332" width="52" height="168" fill="#ece8d8" class="st"/>'
+'<rect x="216" y="332" width="110" height="168" fill="#e4dece" class="st"/>'
+'<polygon points="326,332 428,282 530,332 530,500 326,500" fill="#d4e0c8" class="st"/>'
+'<rect x="326" y="370" width="204" height="130" fill="#dcd8c8" class="st"/>'
+'<rect x="530" y="332" width="270" height="168" fill="#eae4d6" class="st"/>'
+'<polygon points="530,332 800,332 800,430" fill="#d0e4c0" class="st"/>'

/* static number labels */
+'<text class="n s19" x="72" y="22">47</text>'
+'<text class="n s17" x="42" y="50">21</text>'
+'<text class="n s15" x="26" y="78">86</text>'
+'<text class="n s15" x="82" y="74">82</text>'
+'<text class="n s15" x="52" y="100">89</text>'
+'<text class="n s17" x="42" y="136">38</text>'
+'<text class="n s17" x="24" y="164">60</text>'
+'<text class="n s17" x="70" y="164">58</text>'
+'<text class="n s15" x="20" y="192">31</text>'
+'<text class="n s15" x="62" y="192" fill="#cc2200">77</text>'
+'<text class="n s17" x="26" y="220">57</text>'
+'<text class="n s15" x="64" y="248">88</text>'
+'<text class="n s17" x="28" y="278">71</text>'
+'<text class="n s36" x="64" y="384">63</text>'
+'<text class="n s36" x="64" y="440">55</text>'
+'<text class="n s36" x="64" y="484">17</text>'
+'<text class="n s19" x="190" y="22">56</text>'
+'<text class="n s17" x="190" y="56">32</text>'
+'<text class="n s17" x="190" y="86">78</text>'
+'<text class="n s54" x="190" y="162" fill="#7030b0">14</text>'
+'<text class="n s17" x="190" y="215">9</text>'
+'<text class="n s30" x="148" y="144" fill="#008850">2</text>'
+'<text class="n s44" x="280" y="52">12</text>'
+'<text class="n s19" x="236" y="88">72</text>'
+'<text class="n s19" x="286" y="88">61</text>'
+'<text class="n s26" x="388" y="34">6</text>'
+'<text class="n s19" x="368" y="70">52</text>'
+'<text class="n s17" x="350" y="92">1</text>'
+'<text class="n s17" x="402" y="92">74</text>'
+'<text class="n s36" x="478" y="52">26</text>'
+'<text class="n s44" x="620" y="32" fill="#ffffff">65</text>'
+'<text class="n s13" x="546" y="18">5</text>'
+'<text class="n s13" x="576" y="18">48</text>'
+'<text class="n s13" x="608" y="18">30</text>'
+'<text class="n s13" x="640" y="18">20</text>'
+'<text class="n s13" x="672" y="18">64</text>'
+'<text class="n s13" x="718" y="18">29</text>'
+'<text class="n s13" x="752" y="18">15</text>'
+'<text class="n s13" x="546" y="78">79</text>'
+'<text class="n s13" x="576" y="78">33</text>'
+'<text class="n s13" x="608" y="78">23</text>'
+'<text class="n s13" x="640" y="78">15</text>'
+'<text class="n s13" x="672" y="78">69</text>'
+'<text class="n s13" x="718" y="78">34</text>'
+'<text class="n s13" x="752" y="78">11</text>'
+'<text class="n s13" x="740" y="116">87</text>'
+'<text class="n s13" x="774" y="128">34</text>'
+'<text class="n s13" x="740" y="150">28</text>'
+'<text class="n s13" x="774" y="170">11</text>'
+'<text class="n s13" x="740" y="190">69</text>'
+'<text class="n s13" x="774" y="210">34</text>'
+'<text class="n s36" x="258" y="172">22</text>'
+'<text class="n s36" x="400" y="172">46</text>'
+'<text class="n s19" x="298" y="222">50</text>'
+'<text class="n s17" x="340" y="222">90</text>'
+'<text class="n s17" x="390" y="210">66</text>'
+'<text class="n s17" x="438" y="222">10</text>'
+'<text class="n s22" x="338" y="256">37</text>'
+'<text class="n s19" x="380" y="248">33</text>'
+'<text class="n s19" x="422" y="256">75</text>'
+'<text class="n s19" x="302" y="260">80</text>'
+'<text class="n s17" x="450" y="264">28</text>'
+'<text class="n s19" x="328" y="294">67</text>'
+'<text class="n s19" x="372" y="300">45</text>'
+'<text class="n s19" x="418" y="294">77</text>'
+'<text class="n s17" x="250" y="268">39</text>'
+'<text class="n s17" x="250" y="298">80</text>'
+'<text class="n s17" x="250" y="326">73</text>'
+'<text class="n s19" x="464" y="140">59</text>'
+'<text class="n s19" x="504" y="140">91</text>'
+'<text class="n s19" x="464" y="172">67</text>'
+'<text class="n s19" x="504" y="172">83</text>'
+'<text class="n s19" x="464" y="204">53</text>'
+'<text class="n s19" x="504" y="204">75</text>'
+'<text class="n s17" x="464" y="234">62</text>'
+'<text class="n s17" x="504" y="234">66</text>'
+'<text class="n s17" x="464" y="264">40</text>'
+'<text class="n s17" x="504" y="264">41</text>'
+'<text class="n s17" x="464" y="294">39</text>'
+'<text class="n s17" x="504" y="294">42</text>'
+'<text class="n s17" x="558" y="126">10</text>'
+'<text class="n s17" x="598" y="126">79</text>'
+'<text class="n s17" x="638" y="126">83</text>'
+'<text class="n s17" x="678" y="126">33</text>'
+'<text class="n s17" x="558" y="158">23</text>'
+'<text class="n s17" x="598" y="158">84</text>'
+'<text class="n s17" x="638" y="158">85</text>'
+'<text class="n s17" x="678" y="158">11</text>'
+'<text class="n s17" x="558" y="190">92</text>'
+'<text class="n s17" x="598" y="190">93</text>'
+'<text class="n s17" x="638" y="190">87</text>'
+'<text class="n s17" x="678" y="190">34</text>'
+'<text class="n s17" x="558" y="222">94</text>'
+'<text class="n s17" x="598" y="222">95</text>'
+'<text class="n s17" x="638" y="222">96</text>'
+'<text class="n s17" x="678" y="222">97</text>'
+'<text class="n s17" x="558" y="254">98</text>'
+'<text class="n s17" x="598" y="254">99</text>'
+'<text class="n s17" x="638" y="254">64</text>'
+'<text class="n s17" x="678" y="254">29</text>'
+'<text class="n s17" x="558" y="286">15</text>'
+'<text class="n s17" x="598" y="286">20</text>'
+'<text class="n s17" x="638" y="286">48</text>'
+'<text class="n s17" x="678" y="286">30</text>'
+'<text class="n s17" x="558" y="314">5</text>'
+'<text class="n s17" x="598" y="314">69</text>'
+'<text class="n s26" x="128" y="390">23</text>'
+'<text class="n s22" x="156" y="440">25</text>'
+'<text class="n s36" x="182" y="480">81</text>'
+'<text class="n s36" x="254" y="378">18</text>'
+'<text class="n s22" x="240" y="424">36</text>'
+'<text class="n s22" x="270" y="450">4</text>'
+'<text class="n s36" x="240" y="488">44</text>'
+'<text class="n s36" x="378" y="398">45</text>'
+'<text class="n s19" x="340" y="440">53</text>'
+'<text class="n s22" x="378" y="450">77</text>'
+'<text class="n s19" x="416" y="440">68</text>'
+'<text class="n s17" x="340" y="480">76</text>'
+'<text class="n s17" x="378" y="484">54</text>'
+'<text class="n s17" x="416" y="480">43</text>'
+'<text class="n s36" x="488" y="372">35</text>'
+'<text class="n s36" x="564" y="400">3</text>'
+'<text class="n s36" x="632" y="400">49</text>'
+'<text class="n s44" x="730" y="410">70</text>'
+'<text class="n s19" x="488" y="440">8</text>'
+'<text class="n s19" x="528" y="440">16</text>'
+'<text class="n s19" x="568" y="440">19</text>'
+'<text class="n s19" x="608" y="440">27</text>'
+'<text class="n s19" x="648" y="440">43</text>'
+'<text class="n s19" x="688" y="440">62</text>'
+'<text class="n s19" x="730" y="462">7</text>'
+'<text class="n s19" x="488" y="476">13</text>'
+'<text class="n s19" x="528" y="476">24</text>'
+'<text class="n s19" x="568" y="476">31</text>'
+'<text class="n s19" x="608" y="476">51</text>'
+'<text class="n s19" x="648" y="476">58</text>'
+'<text class="n s19" x="688" y="476">60</text>'
+'<text class="n s19" x="488" y="494">74</text>'
+'<text class="n s19" x="528" y="494">76</text>'
+'<rect x="0" y="0" width="800" height="500" fill="none" stroke="#666" stroke-width="2"/>'
/* hit zones and close */
+'<g id="hits"></g>'
+'</svg>';

/* ════ STATE ════ */
var S = {
  running:false, nextNum:1, errors:0,
  startTime:0, elapsed:0,
  tick:null, warnTick:null,
  ysdk:null, memRec:[]
};
var MAX_ERR=3;
var MEDALS=['🥇','🥈','🥉'];

/* ════ UTILS ════ */
function $(id){return document.getElementById(id)}
function pad2(n){return n<10?'0'+n:''+n}
function fmt(ms){var s=Math.floor(ms/1000);return pad2(Math.floor(s/60))+':'+pad2(s%60)}
function cls(el,add,c){if(!el)return;if(add)el.classList.add(c);else el.classList.remove(c)}

/* ════ SCREENS ════ */
function show(id){
  ['start-screen','game-screen','result-screen'].forEach(function(s){
    var el=$(s);if(!el)return;
    if(s===id){el.style.display='flex';el.classList.add('active')}
    else{el.style.display='none';el.classList.remove('active')}
  });
}

/* ════ YANDEX SDK ════ */
function initYSDK(){
  if(typeof YaGames!=='undefined'){
    YaGames.init().then(function(sdk){S.ysdk=sdk}).catch(function(){})
  }
}
function saveRec(recs){
  var j=JSON.stringify(recs);
  if(S.ysdk){S.ysdk.getPlayer().then(function(p){p.setData({sr:recs})}).catch(function(){})}
  try{localStorage.setItem('schulte_r',j)}catch(e){}
  S.memRec=recs;
}
function loadRec(cb){
  if(S.ysdk){
    S.ysdk.getPlayer().then(function(p){return p.getData(['sr'])})
      .then(function(d){cb(d&&d.sr?d.sr:getLocal())})
      .catch(function(){cb(getLocal())});
    return;
  }
  cb(getLocal());
}
function getLocal(){
  try{var s=localStorage.getItem('schulte_r');return s?JSON.parse(s):S.memRec}
  catch(e){return S.memRec}
}

/* ════ RECORDS UI ════ */
function renderRec(id,recs){
  var ul=$(id);if(!ul)return;
  if(!recs||!recs.length){ul.innerHTML='<li><span style="color:#4a4870;font-size:13px">Пока нет записей</span></li>';return}
  ul.innerHTML=recs.map(function(r,i){
    return '<li><span class="rr">'+(MEDALS[i]||(i+1)+'.')+'</span>'
      +'<span class="rs">До <b>'+r.score+'</b>'+(r.won?' ✓':'')+'</span>'
      +'<span class="rt">'+fmt(r.ms)+'</span></li>'
  }).join('');
}

/* ════ TIMER ════ */
function tick(){
  S.elapsed=Date.now()-S.startTime;
  var t=$('hud-timer');if(t)t.textContent=fmt(S.elapsed);
}

/* ════ HEARTS ════ */
function drawHearts(){
  for(var i=1;i<=3;i++){cls($('h'+i),i<=S.errors,'lost')}
}

/* ════ WARN ════ */
function warn(msg){
  clearTimeout(S.warnTick);
  var w=$('warn');if(!w)return;
  w.textContent=msg;w.style.display='block';
  S.warnTick=setTimeout(function(){w.style.display='none'},1600);
}

/* ════ BUILD SVG BOARD + HIT ZONES ════ */
function buildBoard(){
  var c=$('board-container');
  if(!c)return;
  c.innerHTML=BOARD_SVG;
  var hitsEl=document.getElementById('hits');
  if(!hitsEl)return;

  /* Build hit rects for every number */
  var frag=document.createDocumentFragment();
  for(var n=1;n<=99;n++){
    var pos=COORDS[n];
    if(!pos)continue;
    var r=document.createElementNS('http://www.w3.org/2000/svg','rect');
    r.setAttribute('x', pos.x-22);
    r.setAttribute('y', pos.y-20);
    r.setAttribute('width',  44);
    r.setAttribute('height', 40);
    r.setAttribute('class','hit');
    r.setAttribute('data-n', n);
    r.setAttribute('role','button');
    r.setAttribute('aria-label','Число '+n);
    r.setAttribute('tabindex','0');
    /* events */
    (function(num,el){
      if(window.PointerEvent){
        el.addEventListener('pointerdown',function(e){e.preventDefault();handleClick(num)});
      } else {
        el.addEventListener('touchstart',function(e){e.preventDefault();handleClick(num)},{passive:false});
        el.addEventListener('mousedown',function(e){e.preventDefault();handleClick(num)});
      }
      el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();handleClick(num)}});
    })(n,r);
    frag.appendChild(r);
  }
  hitsEl.appendChild(frag);
}

/* ════ CLICK ════ */
function handleClick(n){
  if(!S.running)return;
  if(n===S.nextNum){
    S.nextNum++;
    var nn=$('next-num');
    if(nn)nn.textContent=S.nextNum>99?'✓':S.nextNum;
    if(S.nextNum>99)endGame(true);
  } else {
    S.errors++;
    drawHearts();
    warn('Неверно! Ищите число '+S.nextNum);
    if(S.errors>=MAX_ERR)endGame(false);
  }
}

/* ════ START ════ */
function startGame(){
  show('game-screen');
  S.running=false;S.nextNum=1;S.errors=0;S.elapsed=0;
  var t=$('hud-timer');if(t)t.textContent='00:00';
  var n=$('next-num');if(n)n.textContent='1';
  var w=$('warn');if(w)w.style.display='none';
  drawHearts();
  buildBoard();
  S.running=true;S.startTime=Date.now();
  clearInterval(S.tick);S.tick=setInterval(tick,100);
}

/* ════ END ════ */
function endGame(won){
  S.running=false;clearInterval(S.tick);
  var last=S.nextNum-1;
  show('result-screen');
  var ri=$('res-icon'),rt=$('res-title'),rf=$('res-info');
  if(ri)ri.textContent=won?'🏆':'😤';
  if(rt)rt.textContent=won?'ПОБЕДА!':'ИГРА ОСТАНОВЛЕНА';
  if(rf){
    rf.innerHTML=won
      ?'Все числа найдены!<br><span class="big">'+fmt(S.elapsed)+'</span>'
      :'Вы дошли до числа <strong>'+last+'</strong><br><span class="big">'+fmt(S.elapsed)+'</span>';
  }
  loadRec(function(recs){
    recs.push({score:last,ms:S.elapsed,won:won,date:new Date().toLocaleDateString('ru')});
    recs.sort(function(a,b){return b.score-a.score||a.ms-b.ms});
    recs=recs.slice(0,10);
    saveRec(recs);
    renderRec('rec-result',recs);
    renderRec('rec-main',recs);
  });
}

/* ════ HOME ════ */
function goHome(){
  show('start-screen');
  loadRec(function(r){renderRec('rec-main',r)});
}

/* ════ GLOBALS ════ */
window.G={start:startGame,home:goHome};

/* ════ INIT ════ */
function init(){
  var btn=$('btn-start');
  if(btn){
    if(window.PointerEvent){
      btn.addEventListener('pointerdown',function(e){e.preventDefault();startGame()});
    } else {
      btn.addEventListener('touchstart',function(e){e.preventDefault();startGame()},{passive:false});
      btn.addEventListener('click',startGame);
    }
  }
  initYSDK();
  loadRec(function(r){renderRec('rec-main',r)});
  document.addEventListener('contextmenu',function(e){e.preventDefault()});
  if(window.screen&&window.screen.orientation&&window.screen.orientation.lock){
    window.screen.orientation.lock('landscape').catch(function(){});
  }
}

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',init);
}else{init()}
