(function(){
'use strict';

const IMG_BASE='网页压缩图/小金鱼游戏/';
const AUD_BASE='小金鱼游戏音频/';

const WORDS={
 curtain:['curtain','窗帘','🪟'], dots:['pink dots','粉红圆点','🔴'],
 yellow_flower:['yellow flower','小黄花','🌼'], flower:['flower','红花','🌺'],
 flowerpot:['flowerpot','大花盆','🪴'], crackers:['crackers','饼干','🍪'],
 candy_jar:['candy jar','糖果罐','🍬'], jar:['jar','小罐子','🫙'],
 apple:['apple','苹果','🍎'], banana:['banana','香蕉','🍌'],
 strawberry:['strawberry','草莓','🍓'], cherries:['cherries','樱桃','🍒'],
 fork:['fork','叉子','🍴'], horse:['toy horse','小木马','🐴'],
 boat:['sailboat','小帆船','⛵'], sock:['sock','蓝袜子','🧦'],
 clock:['alarm clock','闹钟','⏰'], desk:['desk','红书桌','🪑'],
 sun:['sun','小太阳','☀️'], airplane:['airplane','小飞机','✈️'],
 coat:['coat','蓝外套','🧥'], umbrella:['umbrella','黄雨伞','☂️'],
 balloon:['balloon','气球','🎈'], house:['house','小房子','🏠'],
 giraffe:['giraffe','长颈鹿','🦒'], elephant:['elephant','大象','🐘'],
 doll:['doll','洋娃娃','🪆'], truck:['truck','卡车','🚚'],
 rocket:['rocket','火箭','🚀'], blocks:['blocks','积木','🧱'],
 window:['window','窗户','🪟'], chair:['chair','绿椅子','🪑'],
 drawer:['drawer','抽屉','🗄️'], pencils:['pencils','铅笔','✏️'],
 room_chair:['chair','椅子','🪑'], ball:['ball','球','🔴'],
 shoes:['shoes','鞋子','👢'], hat:['hat','帽子','🧢'],
 picture:['picture','挂画','🖼️'],
 bird:['bird','小鸟','🐦'], snake:['snake','小蛇','🐍'],
 green_fish:['green fish','绿色小鱼','🐟'], flag:['flag','旗子','🚩'],
 dice:['dice','骰子','🎲'], spinning_top:['spinning top','陀螺','🪀'],
 target:['target','靶子','🎯'], grass:['grass','小草','🌿'],
 clown:['clown','小丑','🤡']
};

const HIDE_LEVELS=[
 {img:'scene_04.webp', zh:'波点窗帘', en:'Polka-Dot Curtain',
  fish:[748,125,922,222],
  items:[['curtain',[320,40,560,560]],['dots',[580,260,1020,560]]]},
 {img:'scene_06.webp', zh:'花盆里', en:'Flowerpots',
  fish:[895,50,990,160],
  items:[['yellow_flower',[35,240,300,620]],['flower',[310,210,545,620]],['flowerpot',[585,390,1080,635]]]},
 {img:'scene_08.webp', zh:'糖果罐', en:'Candy Jar',
  fish:[655,225,765,315],
  items:[['crackers',[20,110,295,610]],['candy_jar',[330,170,570,610]],['jar',[935,240,1125,600]]]},
 {img:'scene_09.webp', zh:'草莓碗', en:'Strawberry Bowl',
  fish:[445,290,542,380], altFish:[1000,160,1115,260],
  items:[['apple',[25,80,285,225]],['banana',[265,55,495,218]],['strawberry',[238,262,445,392]],['cherries',[5,355,260,605]],['fork',[730,190,1065,355]]]},
 {img:'scene_10.webp', zh:'小房间', en:'Bedroom',
  fish:[830,350,935,435],
  items:[
   ['horse',[56,35,160,126]],['boat',[168,35,272,126]],
   ['picture',[315,55,455,226]],['sun',[585,55,768,292]],
   ['hat',[1032,40,1136,118]],['coat',[998,152,1146,338]],
   ['airplane',[816,250,898,326]],
   ['pencils',[308,256,360,362]],['clock',[360,266,438,362]],
   ['sock',[140,338,195,448]],['drawer',[22,126,286,600]],
   ['room_chair',[524,284,658,605]],['room_chair',[416,455,650,605]],
   ['desk',[292,362,524,602]],
   ['ball',[756,522,854,624]],
   ['shoes',[1010,424,1072,528]],['umbrella',[1072,362,1136,548]]
  ]},
 {img:'scene_11.webp', zh:'玩具堆', en:'Toy Mountain',
  fish:[962,500,1028,608],
  items:[
   ['balloon',[18,175,85,300]],['doll',[215,458,300,610]],
   ['green_fish',[204,90,378,192]],['flag',[380,42,488,152]],
   ['clown',[592,255,686,382]],['target',[485,62,674,286]],
   ['grass',[145,602,214,646]],['spinning_top',[322,588,392,646]],['dice',[424,578,490,646]],
   ['giraffe',[95,60,275,285]],['house',[25,305,225,585]],
   ['elephant',[190,265,480,565]],['truck',[455,465,675,585]],
   ['bird',[752,30,898,148]],['snake',[926,72,1096,252]],
   ['rocket',[845,215,955,590]],['blocks',[1025,240,1140,605]]
  ]},
 {img:'scene_12.webp', zh:'三折镜', en:'Mirror',
  fish:[225,225,395,315],
  mirrors:[[110,230,195,315],[445,230,535,315]],
  items:[['window',[900,10,1145,455]],['chair',[635,435,885,640]]]}
];

const SWIM_SCENES=[
 {img:'scene_09.webp', icon:'🍓', zh:'水果桌', en:'Fruit Table',
  items:[['apple',[25,80,285,225]],['banana',[265,55,495,218]],['strawberry',[240,260,540,385]],['cherries',[5,355,260,605]],['fork',[730,195,1065,350]]]},
 {img:'scene_10.webp', icon:'🛏️', zh:'小房间', en:'Bedroom',
  items:[['horse',[55,35,165,130]],['boat',[170,35,275,130]],['sock',[130,325,215,455]],['clock',[355,265,445,355]],['desk',[295,355,650,595]],['airplane',[810,250,905,325]],['coat',[995,150,1145,335]],['umbrella',[1065,355,1140,545]]]},
 {img:'scene_11.webp', icon:'🦒', zh:'玩具王国', en:'Toy World',
  items:[['balloon',[18,175,85,300]],['house',[25,305,225,585]],['giraffe',[95,60,275,285]],['elephant',[190,265,480,565]],['doll',[225,460,315,605]],['truck',[455,465,675,585]],['rocket',[845,215,955,590]],['blocks',[1025,240,1140,605]]]}
];

const W=1152, H=648;

// 轻量 Web Audio 拟声音效（零体积占用）
function createSfx(){
 let ac=null;
 function ctx(){
  if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C();}
  if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});
  return ac;
 }
 function tone(freq,dur,type='sine',vol=0.14,delay=0,endFreq=null){
  const c=ctx();if(!c)return;
  const t=c.currentTime+delay;
  const o=c.createOscillator(), g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(freq,t);
  if(endFreq)o.frequency.exponentialRampToValueAtTime(endFreq,t+dur);
  g.gain.setValueAtTime(0.0001,t);
  g.gain.linearRampToValueAtTime(vol,t+0.015);
  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g);g.connect(c.destination);
  o.start(t);o.stop(t+dur+0.02);
 }
 return {
  bloop(){tone(340,0.13,'sine',0.12,0,660)},
  boing(){tone(280,0.14,'triangle',0.11,0,210)},
  ding(){tone(660,0.16,'sine',0.13,0);tone(880,0.22,'sine',0.13,0.09)},
  splash(){tone(420,0.14,'sine',0.12,0,760);tone(560,0.18,'sine',0.11,0.07,980);tone(780,0.24,'triangle',0.12,0.15,1180)},
  munch(){tone(520,0.08,'sine',0.14,0,860);tone(760,0.11,'triangle',0.12,0.055,1140)},
  grow(){[523,659,784,1046,1318].forEach((f,i)=>tone(f,0.19,'triangle',0.13,i*0.07))},
  ouch(){tone(310,0.15,'sawtooth',0.08,0,150);tone(210,0.19,'triangle',0.11,0.06,105)},
  fanfare(){[523,659,784,1046].forEach((f,i)=>tone(f,0.24,'triangle',0.13,i*0.11))}
 };
}

window.createGoldfishGame=function createGoldfishGame(){
 const root=document.querySelector('#gfGame');
 if(!root)return {open(){},close(){},onKey(){}};
 const q=s=>root.querySelector(s);
 const cv=q('#gfgCanvas'), subBar=q('#gfgSub'), banner=q('#gfgBanner');
 const btnEn=q('#gfgEn'), btnZh=q('#gfgZh'), btnHint=q('#gfgHint');
 const tabBtns=[q('#gfgTab1'),q('#gfgTab2'),q('#gfgTab3'),q('#gfgTab4')];
 const modal=q('#gfgModal'), modalTitle=q('#gfgModalTitle'), modalDesc=q('#gfgModalDesc'), modalBtns=q('#gfgModalBtns');
 const ctx=cv.getContext('2d');
 const sfx=createSfx();
 const audio=new Audio();

 let active=false, lang='en', stage=1, rafId=0, lastTs=0;
 let hideIdx=0, hideFound=false, hideIdle=0, hideHint=false, hideSwim=null, hideNextTimer=0;
 let swimIdx=0, swimFound=new Set(), swimHoverKey='', swimSpokenAt=0, swimWon=false;
 let swimFish={x:576,y:324,tx:576,ty:324,vx:0,vy:0,facing:1,bob:0};
 let pondDiff='easy', pondFishes=[], pondWon=false, pondIdle=0, pondHint=false, pondWrongAt=0;
 const FEED_GOAL=30, FEED_STEP=10;
 let feedScore=0, feedWon=false, feedOuchAt=0, feedHintId=0, feedNextId=1;
 let feedFish={x:576,y:324,tx:576,ty:324,vx:0,vy:0,facing:1,bob:0,scale:0.56,targetScale:0.56,invuln:0,chomp:0,growGlow:0,shrinkDip:0};
 let feedEntities=[], feedAmbBubbles=[], feedWeeds=[];
 let particles=[], popups=[], glows=[], scorePops=[];
 let voiceSerial=0;

 // 预加载原画小金鱼 & 场景图缓存
 const imgCache=new Map();
 function getImg(name){
  let im=imgCache.get(name);
  if(!im){im=new Image();im.src=IMG_BASE+name;imgCache.set(name,im);}
  return im;
 }
 const heroImg=getImg('fish-hero.png');
 const friendImg=getImg('fish-friend.png');

 function playVoice(key){
  const id=++voiceSerial;
  audio.pause();
  audio.src=AUD_BASE+lang+'_'+key+'.mp3';
  audio.play().catch(()=>{});
  return id;
 }
 function stopVoice(){voiceSerial++;audio.pause();}

 function setBanner(zh,en){banner.textContent=lang==='en'?en:zh;}

 function showModal(zhTitle,enTitle,zhDesc,enDesc,actions){
  modalTitle.textContent=lang==='en'?enTitle:zhTitle;
  modalDesc.textContent=lang==='en'?enDesc:zhDesc;
  modalBtns.replaceChildren();
  actions.forEach(([zhLbl,enLbl,cls,fn])=>{
   const b=document.createElement('button');
   b.type='button';b.className=cls;
   b.textContent=lang==='en'?enLbl:zhLbl;
   b.onclick=()=>{modal.hidden=true;fn();};
   modalBtns.append(b);
  });
  modal.hidden=false;
 }
 function hideModal(){modal.hidden=true;}

 // 粒子与弹窗特效
 function spawnBubbles(x,y,n=6,color='rgba(255,255,255,0.85)',heart=false){
  for(let i=0;i<n;i++){
   particles.push({
    kind:heart?'heart':'bubble',
    x:x+(Math.random()-0.5)*36, y:y+(Math.random()-0.5)*24,
    vx:(Math.random()-0.5)*45, vy:-55-Math.random()*75,
    r:5+Math.random()*9, life:0, max:0.9+Math.random()*0.7, color
   });
  }
 }
 function spawnConfetti(n=70){
  const cols=['#ff4d79','#ffca41','#35b46e','#3da5ff','#b46cff','#ff7f3f'];
  for(let i=0;i<n;i++){
   particles.push({
    kind:'confetti',
    x:W*(0.15+Math.random()*0.7), y:H*(0.1+Math.random()*0.35),
    vx:(Math.random()-0.5)*280, vy:-180-Math.random()*200,
    r:6+Math.random()*7, rot:Math.random()*6.28, vr:(Math.random()-0.5)*10,
    life:0, max:1.6+Math.random()*1.1, color:cols[i%cols.length]
   });
  }
 }
 function spawnPopup(x,y,text,accent='#226446'){
  popups.push({x:Math.max(110,Math.min(W-110,x)),y:Math.max(54,Math.min(H-36,y)),text,accent,life:0,max:1.8});
 }
 function spawnGlow(box,color='#ffca41',max=1.2){
  glows.push({box,color,life:0,max});
 }
 function spawnScorePop(x,y,text,fill='#ffe95c',stroke='#1d5a3b'){
  scorePops.push({x:Math.max(48,Math.min(W-48,x)),y:Math.max(54,Math.min(H-48,y)),text,fill,stroke,life:0,max:0.95});
 }

 // ---- STAGE 1: 躲猫猫找小金鱼 ----
 function initHide(idx){
  if(hideNextTimer){clearTimeout(hideNextTimer);hideNextTimer=0;}
  hideIdx=Math.max(0,Math.min(HIDE_LEVELS.length-1,idx));
  hideFound=false;hideIdle=0;hideHint=false;hideSwim=null;
  particles=[];popups=[];glows=[];scorePops=[];hideModal();
  const lv=HIDE_LEVELS[hideIdx];
  getImg(lv.img);
  if(HIDE_LEVELS[hideIdx+1])getImg(HIDE_LEVELS[hideIdx+1].img);
  renderSubBar();
  setBanner('小金鱼躲在画面里啦，点一点把它找出来！','Where is the goldfish? Tap to find it!');
 }

 // ---- STAGE 2: 带小金鱼游动学单词 ----
 function initSwim(idx){
  swimIdx=Math.max(0,Math.min(SWIM_SCENES.length-1,idx));
  swimFound=new Set();swimHoverKey='';swimSpokenAt=0;swimWon=false;
  particles=[];popups=[];glows=[];scorePops=[];hideModal();
  swimFish={x:576,y:324,tx:576,ty:324,vx:0,vy:0,facing:1,bob:0};
  getImg(SWIM_SCENES[swimIdx].img);
  renderSubBar();
  setBanner('移动鼠标或拖动小金鱼，游到物品前听英文集星星！','Guide the goldfish to each item to hear its word & collect stars!');
 }

 // ---- STAGE 3: 鱼群里找白眼圈主角 ----
 function pondBoundsAtY(y){
  // 还原 13.jpg 梯形砖墙池塘安全游动边界
  const t=Math.max(0,Math.min(1,(y-430)/165));
  const minX=135+t*115;
  const maxX=1015-t*115;
  return [minX,maxX];
 }
 function initPond(diff){
  pondDiff=diff||pondDiff;
  pondWon=false;pondIdle=0;pondHint=false;pondWrongAt=0;
  particles=[];popups=[];glows=[];scorePops=[];hideModal();
  getImg('pond_bg.webp');
  const count=pondDiff==='easy'?15:27;
  const speed=pondDiff==='easy'?28:46;
  const scaleBase=pondDiff==='easy'?0.86:0.72;
  pondFishes=[];
  for(let i=0;i<count;i++){
   const isHero=i===0;
   const y=190+Math.random()*365;
   const [x0,x1]=pondBoundsAtY(y);
   const x=x0+Math.random()*(x1-x0);
   const ang=Math.random()*Math.PI*2;
   const spd=speed*(0.72+Math.random()*0.55);
   pondFishes.push({
    hero:isHero, x, y,
    vx:Math.cos(ang)*spd, vy:Math.sin(ang)*spd*0.45,
    scale:isHero?(scaleBase*1.04):(scaleBase*(0.88+Math.random()*0.24)),
    phase:Math.random()*6.28, wiggle:0
   });
  }
  // 把主角随机插入绘制顺序，避免永远浮在最顶层或最底层
  const heroObj=pondFishes.shift();
  pondFishes.splice(Math.floor(Math.random()*(pondFishes.length+1)),0,heroObj);
   renderSubBar();
   setBanner('在游动的鱼群里，找出「眼睛带白圈」的主角小金鱼！','Spot our special goldfish with the white ring around its eye!');
  }

  // ---- STAGE 4: 水下吃小红虫 & 丰年虾长大 ----
  function feedScaleFor(score){
   const tier=Math.min(3,Math.floor(score/FEED_STEP));
   const rem=score>=FEED_GOAL?0:(score%FEED_STEP);
   return 0.56+tier*0.24+rem*0.008;
  }
  function feedSizeLabel(score){
   const tier=Math.min(3,Math.floor(score/FEED_STEP));
   const zh=['Lv.1 小鱼苗','Lv.2 长大啦','Lv.3 大金鱼','Lv.4 超级大金鱼'][tier];
   const en=['Lv.1 Tiny Fish','Lv.2 Growing!','Lv.3 Big Fish','Lv.4 Super Fish'][tier];
   return lang==='en'?en:zh;
  }
  function spawnFeedEntity(kind, inside){
   const isHazard=kind==='crab'||kind==='crayfish';
   let x, y, vx, vy, fromLeft=Math.random()<0.5;
   for(let tries=0;tries<12;tries++){
    if(kind==='crab'){
     y=395+Math.random()*165;
    }else if(kind==='crayfish'){
     y=130+Math.random()*300;
    }else{
     y=95+Math.random()*465;
    }
    x=inside?(90+Math.random()*(W-180)):(fromLeft?(-36-Math.random()*40):(W+36+Math.random()*40));
    if(!inside||Math.hypot(x-feedFish.x,y-feedFish.y)>(isHazard?250:120))break;
   }
   const dir=inside?(Math.random()<0.5?1:-1):(fromLeft?1:-1);
   if(kind==='worm'){
    vx=dir*(42+Math.random()*34); vy=(Math.random()-0.5)*22;
   }else if(kind==='shrimp'){
    vx=dir*(50+Math.random()*38); vy=(Math.random()-0.5)*28;
   }else if(kind==='crab'){
    vx=dir*(48+Math.random()*28); vy=(Math.random()-0.5)*14;
   }else{
    vx=dir*(46+Math.random()*26); vy=(Math.random()-0.5)*18;
   }
   return {
    id:feedNextId++, kind, isHazard, x, y, vx, vy,
    r:kind==='crab'?30:(kind==='crayfish'?32:(kind==='worm'?20:22)),
    phase:Math.random()*6.28,
    scale:kind==='crab'?0.95:(kind==='crayfish'?0.92:(0.9+Math.random()*0.22))
   };
  }
  function updateFeedHud(){
   const scEl=q('#gfgFeedScore'), lvEl=q('#gfgFeedLv');
   if(scEl)scEl.textContent='🪱 '+feedScore+' / '+FEED_GOAL;
   if(lvEl)lvEl.textContent='🐠 '+feedSizeLabel(feedScore);
  }
  function initFeed(){
   feedScore=0;feedWon=false;feedOuchAt=0;feedHintId=0;
   particles=[];popups=[];glows=[];scorePops=[];hideModal();
   feedFish={x:576,y:324,tx:576,ty:324,vx:0,vy:0,facing:1,bob:0,scale:feedScaleFor(0),targetScale:feedScaleFor(0),invuln:0,chomp:0,growGlow:0,shrinkDip:0};
   feedEntities=[];
   // 食物 8 只（4 小红虫 + 4 小丰年虾），障碍仅 2 只（1 小螃蟹 + 1 小龙虾，低占比 20%）
   ['worm','worm','worm','worm','shrimp','shrimp','shrimp','shrimp','crab','crayfish'].forEach(k=>{
    feedEntities.push(spawnFeedEntity(k,true));
   });
   feedAmbBubbles=[];
   for(let i=0;i<18;i++){
    feedAmbBubbles.push({x:Math.random()*W,y:Math.random()*H,r:3+Math.random()*8,vy:18+Math.random()*34,ph:Math.random()*6.28});
   }
   feedWeeds=[
    {x:72,h:215,sway:1.1,hue:'#2d8a68',leaves:7},
    {x:148,h:155,sway:1.4,hue:'#3aa078',leaves:5},
    {x:365,h:125,sway:1.2,hue:'#2a7d60',leaves:5},
    {x:770,h:140,sway:1.3,hue:'#33926d',leaves:5},
    {x:995,h:185,sway:1.0,hue:'#2d8a68',leaves:6},
    {x:1078,h:230,sway:1.35,hue:'#399f77',leaves:7}
   ];
   renderSubBar();
   setBanner('移动鼠标或手指带小金鱼吃小红虫和小丰年虾！每吃 10 只长大一截，吃够 30 只过关，躲开小螃蟹和小龙虾哦！',
    'Swim to eat red worms & baby shrimp! Grow bigger every 10, reach 30 to win — watch out for crabs & crayfish!');
  }

 function renderSubBar(){
  subBar.replaceChildren();
  if(stage===1){
   const wrap=document.createElement('div');wrap.className='gfg-dots';
   HIDE_LEVELS.forEach((lv,i)=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='gfg-dot'+(i===hideIdx?' on':'');
    b.textContent=(i+1)+' '+(lang==='en'?lv.en:lv.zh);
    b.onclick=()=>{stopVoice();initHide(i)};
    wrap.append(b);
   });
   subBar.append(wrap);
  }else if(stage===2){
   const wrap=document.createElement('div');wrap.className='gfg-dots';
   SWIM_SCENES.forEach((sc,i)=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='gfg-dot'+(i===swimIdx?' on':'');
    b.textContent=sc.icon+' '+(lang==='en'?sc.en:sc.zh);
    b.onclick=()=>{stopVoice();initSwim(i)};
    wrap.append(b);
   });
   const st=document.createElement('span');
   st.className='gfg-stars';
   st.id='gfgStars';
   st.textContent='⭐ '+swimFound.size+' / '+SWIM_SCENES[swimIdx].items.length;
   subBar.append(wrap,st);
  }else if(stage===3){
   const wrap=document.createElement('div');wrap.className='gfg-dots';
   [['easy','🐢 简单 (15条)','🐢 Easy (15)'],['hard','🐠 挑战 (27条)','🐠 Challenge (27)']].forEach(([d,zh,en])=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='gfg-dot'+(pondDiff===d?' on':'');
    b.textContent=lang==='en'?en:zh;
    b.onclick=()=>{stopVoice();initPond(d)};
    wrap.append(b);
   });
   const rep=document.createElement('button');
   rep.type='button';rep.className='gfg-dot';
   rep.textContent=lang==='en'?'🔄 Shuffle':'🔄 重新开一局';
   rep.onclick=()=>{stopVoice();initPond(pondDiff)};
   subBar.append(wrap,rep);
  }else{
   const wrap=document.createElement('div');wrap.className='gfg-dots';
   const sc=document.createElement('span');
   sc.className='gfg-stars';sc.id='gfgFeedScore';
   sc.textContent='🪱 '+feedScore+' / '+FEED_GOAL;
   const lv=document.createElement('span');
   lv.className='gfg-dot on';lv.id='gfgFeedLv';
   lv.textContent='🐠 '+feedSizeLabel(feedScore);
   const leg=document.createElement('span');
   leg.className='gfg-dot';
   leg.textContent=lang==='en'?'🪱🦐 +1  |  🦀🦞 -1':'🪱红虫 / 🦐丰年虾 +1 · 🦀螃蟹 / 🦞龙虾 -1';
   wrap.append(sc,lv,leg);
   const rep=document.createElement('button');
   rep.type='button';rep.className='gfg-dot';
   rep.textContent=lang==='en'?'🔄 Restart':'🔄 重新开始';
   rep.onclick=()=>{stopVoice();initFeed()};
   subBar.append(wrap,rep);
  }
 }

 function setStage(s){
  stage=s;
  stopVoice();
  if(hideNextTimer){clearTimeout(hideNextTimer);hideNextTimer=0;}
  tabBtns.forEach((b,i)=>b&&b.setAttribute('aria-pressed',String(i+1===stage)));
  if(stage===1)initHide(0);
  else if(stage===2)initSwim(0);
  else if(stage===3)initPond(pondDiff);
  else initFeed();
 }

 // 坐标换算：屏幕 -> 1152x648 逻辑坐标
 function toCanvasPt(ev){
  const r=cv.getBoundingClientRect();
  return [(ev.clientX-r.left)*(W/r.width), (ev.clientY-r.top)*(H/r.height)];
 }
 function inBox(x,y,b,pad=0){
  return x>=b[0]-pad&&x<=b[2]+pad&&y>=b[1]-pad&&y<=b[3]+pad;
 }

 // 交互处理
 function handleTap(x,y){
  if(!modal.hidden)return;
  if(stage===1){
   if(hideFound)return;
   const lv=HIDE_LEVELS[hideIdx];
   const hitMain=inBox(x,y,lv.fish,18);
   const hitAlt=lv.altFish&&inBox(x,y,lv.altFish,16);
   if(hitMain||hitAlt){
    const box=hitMain?lv.fish:lv.altFish;
    hideFound=true;hideHint=false;
    const cx=(box[0]+box[2])/2, cy=(box[1]+box[3])/2;
    hideSwim={x:cx,y:cy,t:0,startX:cx,startY:cy,scale:Math.max(0.75,(box[2]-box[0])/115)};
    sfx.splash();
    spawnBubbles(cx,cy,14,'rgba(255,255,255,0.9)',false);
    spawnBubbles(cx,cy,6,'#ff5c8a',true);
    const cue='found_'+((hideIdx%3)+1);
    playVoice(cue);
    spawnPopup(cx,cy-45,lang==='en'?'🎉 Found it!':'🎉 找到小金鱼啦！','#d93860');
    setBanner('太棒啦！小金鱼摇着爱心尾巴游去下一幕啦～','Yay! The goldfish is swimming to the next scene!');
    hideNextTimer=setTimeout(()=>{
     hideNextTimer=0;
     if(!active||stage!==1)return;
     if(hideIdx<HIDE_LEVELS.length-1){
      initHide(hideIdx+1);
     }else{
      sfx.fanfare();spawnConfetti(85);playVoice('win_s1');
      showModal('🎉 第一关通关啦！','🎉 Stage 1 Complete!',
       '你把 7 幕里躲起来的小金鱼全部找出来啦！要继续带小金鱼游动学单词吗？',
       'You found the goldfish in all 7 scenes! Ready to swim and learn words?',
       [['去第 2 关：游动学单词 ›','Go to Stage 2: Swim & Learn ›','gfg-btn-primary',()=>setStage(2)],
        ['再玩一次躲猫猫','Play Hide & Seek Again','gfg-btn-ghost',()=>initHide(0)]]);
     }
    },1850);
    return;
   }
   // 三折镜左右倒影彩蛋
   if(lv.mirrors&&lv.mirrors.some(m=>inBox(x,y,m,12))){
    sfx.boing();playVoice('mirror');
    spawnBubbles(x,y,5,'rgba(130,210,255,0.85)');
    spawnPopup(x,y-36,lang==='en'?'🪞 Mirror reflection!':'🪞 这是镜子里的倒影哦','#3277a8');
    setBanner('那是镜子里的倒影哦，再仔细看看中间那条！','That is the mirror reflection — look in the middle!');
    return;
   }
   // 点到场景里的其他物品：念单词！
   for(const [key,box] of lv.items){
    if(inBox(x,y,box,8)){
     const [en,zh,emo]=WORDS[key];
     sfx.boing();playVoice(key);
     spawnGlow(box,'#ffca41',1.1);
     spawnBubbles(x,y,4,'rgba(255,255,255,0.8)');
     const cx=(box[0]+box[2])/2, cy=Math.max(70,box[1]+16);
     spawnPopup(cx,cy,lang==='en'?(emo+' '+en+' · '+zh):(emo+' '+zh+' · '+en),'#86490b');
     setBanner('这是「'+zh+'（'+en+'）」，小金鱼不在这里，再找找！','That is '+en+'! Keep looking for the goldfish!');
     return;
    }
   }
   sfx.bloop();spawnBubbles(x,y,4);
  }else if(stage===2){
   // 手机/电脑点击：让小金鱼直接游过去，若正好点在物品上立刻触发
   swimFish.tx=Math.max(45,Math.min(W-45,x));
   swimFish.ty=Math.max(45,Math.min(H-45,y));
   sfx.bloop();spawnBubbles(swimFish.x,swimFish.y,3);
   checkSwimVisit(x,y,true);
  }else if(stage===3){
   if(pondWon)return;
   // 从上层往底层命中检测，优先判定主角（宽容半径方便低龄宝宝点中）
   const hero=pondFishes.find(f=>f.hero);
   if(hero&&Math.hypot(x-hero.x,y-hero.y)<=64*hero.scale){
    pondWon=true;pondHint=false;
    sfx.fanfare();playVoice('win_s3');
    spawnConfetti(95);
    spawnBubbles(hero.x,hero.y,14,'#ff5c8a',true);
    spawnPopup(hero.x,hero.y-60,lang==='en'?'⭐ Special Goldfish!':'⭐ 找到白眼圈主角啦！','#d93860');
    setBanner('太棒啦！你找到了眼睛带白圈的主角小金鱼！','Hooray! You found our special goldfish with the white eye ring!');
    setTimeout(()=>{
     if(!active||stage!==3||!pondWon)return;
     showModal('🏆 超级小侦探通关！','🏆 Super Detective!',
      '你一眼就在鱼群里认出了带白眼圈的主角小金鱼！',
      'You spotted our special goldfish in the whole pond!',
      [['去第 4 关：水下吃虫 ›','Go to Stage 4: Underwater Feast ›','gfg-btn-primary',()=>setStage(4)],
       ['再玩一局鱼群挑战','Play Pond Again','gfg-btn-ghost',()=>initPond(pondDiff==='easy'?'hard':'easy')]]);
    },2200);
    return;
   }
   // 点中其他小伙伴
   for(let i=pondFishes.length-1;i>=0;i--){
    const f=pondFishes[i];
    if(!f.hero&&Math.hypot(x-f.x,y-f.y)<=52*f.scale){
     f.wiggle=1;
     sfx.boing();
     spawnBubbles(f.x,f.y,5);
     const now=performance.now();
     if(now-pondWrongAt>1800){
      pondWrongAt=now;
      playVoice('wrong_pond');
     }
     spawnPopup(f.x,f.y-42,lang==='en'?'No white eye ring!':'没有白眼圈哦','#78512e');
     return;
    }
   }
    sfx.bloop();spawnBubbles(x,y,4);
   }else if(stage===4){
    feedFish.tx=Math.max(48,Math.min(W-48,x));
    feedFish.ty=Math.max(58,Math.min(H-52,y));
    sfx.bloop();spawnBubbles(feedFish.x,feedFish.y,3,'rgba(220,250,255,0.85)');
   }
  }

 function checkSwimVisit(x,y,force){
  const sc=SWIM_SCENES[swimIdx];
  let hitKey='', hitBox=null;
  for(const [key,box] of sc.items){
   if(inBox(x,y,box,10)){hitKey=key;hitBox=box;break;}
  }
  if(!hitKey){swimHoverKey='';return;}
  const now=performance.now();
  if(!force&&hitKey===swimHoverKey&&now-swimSpokenAt<2600)return;
  swimHoverKey=hitKey;swimSpokenAt=now;
  const isNew=!swimFound.has(hitKey);
  swimFound.add(hitKey);
  const [en,zh,emo]=WORDS[hitKey];
  sfx.ding();playVoice(hitKey);
  spawnGlow(hitBox,'#35b46e',1.4);
  spawnBubbles((hitBox[0]+hitBox[2])/2,(hitBox[1]+hitBox[3])/2,8,'#ffca41',false);
  const cx=(hitBox[0]+hitBox[2])/2, cy=Math.max(66,hitBox[1]+10);
  spawnPopup(cx,cy,lang==='en'?(emo+' '+en+' · '+zh):(emo+' '+zh+' · '+en),'#226446');
  const stEl=q('#gfgStars');
  if(stEl)stEl.textContent='⭐ '+swimFound.size+' / '+sc.items.length;
  setBanner('小金鱼认识了：'+zh+'（'+en+'）！已收集 '+swimFound.size+'/'+sc.items.length+' 颗星星','Goldfish learned: '+en+' ('+zh+')! Stars: '+swimFound.size+'/'+sc.items.length);
  if(isNew&&swimFound.size===sc.items.length&&!swimWon){
   swimWon=true;
   setTimeout(()=>{
    if(!active||stage!==2)return;
    sfx.fanfare();spawnConfetti(80);playVoice('win_s2');
    const hasNext=swimIdx<SWIM_SCENES.length-1;
    showModal('⭐ 单词全部收集完成！','⭐ All Words Collected!',
     '太厉害啦！「'+sc.zh+'」里的 '+sc.items.length+' 个单词小金鱼全部学完啦！',
     'Awesome! You learned all '+sc.items.length+' words in '+sc.en+'!',
     hasNext
      ?[['去下一个场景：'+SWIM_SCENES[swimIdx+1].zh+' ›','Next Room: '+SWIM_SCENES[swimIdx+1].en+' ›','gfg-btn-primary',()=>initSwim(swimIdx+1)],
        ['去第 3 关：鱼群找主角','Stage 3: Find Hero Fish','gfg-btn-ghost',()=>setStage(3)]]
      :[['去第 3 关：鱼群找主角 ›','Go to Stage 3: Fish Pond ›','gfg-btn-primary',()=>setStage(3)],
        ['再逛一遍玩具王国','Explore Again','gfg-btn-ghost',()=>initSwim(swimIdx)]]);
   },1100);
  }
 }

 let dragging=false;
 cv.addEventListener('pointerdown',e=>{
  if(e.button)return;
  dragging=true;
  const [x,y]=toCanvasPt(e);
  handleTap(x,y);
 });
 cv.addEventListener('pointermove',e=>{
  if((stage!==2&&stage!==4)||!modal.hidden)return;
  if(e.pointerType==='mouse'||dragging){
   const [x,y]=toCanvasPt(e);
   if(stage===2){
    swimFish.tx=Math.max(45,Math.min(W-45,x));
    swimFish.ty=Math.max(45,Math.min(H-45,y));
   }else{
    feedFish.tx=Math.max(48,Math.min(W-48,x));
    feedFish.ty=Math.max(58,Math.min(H-52,y));
   }
  }
 });
 window.addEventListener('pointerup',()=>{dragging=false});

 // ---- 绘制辅助 ----
 function drawFishSprite(img,x,y,scale,facing,angle,wigglePhase){
  if(!img||!img.complete||!img.naturalWidth)return;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(facing<0?-scale:scale,scale);
  ctx.rotate(angle);
  const squ=1+Math.sin(wigglePhase)*0.055;
  ctx.scale(squ,1/squ);
  const fw=img.naturalWidth, fh=img.naturalHeight;
  ctx.drawImage(img,-fw/2,-fh/2,fw,fh);
  ctx.restore();
 }

 function drawRR(x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);
  ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);
  ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();
 }

 // ---- 第四关水下绘本风绘制 ----
 function drawUnderwaterBg(now,dt){
  // 水彩渐变水体
  const g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#4cb8cf');
  g.addColorStop(0.45,'#258ea9');
  g.addColorStop(0.86,'#176b87');
  g.addColorStop(1,'#12566e');
  ctx.fillStyle=g;
  ctx.fillRect(0,0,W,H);

  // 顶部柔和阳光波束
  ctx.save();
  for(let i=0;i<5;i++){
   const bx=140+i*225+Math.sin(now/1800+i*1.3)*28;
   const ray=ctx.createLinearGradient(bx,0,bx+70,H*0.72);
   ray.addColorStop(0,'rgba(225,252,255,0.22)');
   ray.addColorStop(1,'rgba(225,252,255,0)');
   ctx.fillStyle=ray;
   ctx.beginPath();
   ctx.moveTo(bx-32,0);ctx.lineTo(bx+44,0);
   ctx.lineTo(bx+145,H*0.76);ctx.lineTo(bx+20,H*0.76);
   ctx.closePath();ctx.fill();
  }
  ctx.restore();

  // 水面微光波浪线
  ctx.save();
  ctx.strokeStyle='rgba(255,255,255,0.22)';ctx.lineWidth=3;
  ctx.beginPath();
  for(let x=0;x<=W;x+=36){
   const wy=24+Math.sin(x*0.018+now/550)*5;
   if(x===0)ctx.moveTo(x,wy);else ctx.lineTo(x,wy);
  }
  ctx.stroke();
  ctx.restore();

  // 底部暖沙河床 + 绘本风小鹅卵石
  ctx.save();
  const sg=ctx.createLinearGradient(0,H-82,0,H);
  sg.addColorStop(0,'#d8b882');sg.addColorStop(1,'#b89258');
  ctx.fillStyle=sg;
  ctx.beginPath();
  ctx.moveTo(0,H-54);
  ctx.quadraticCurveTo(W*0.25,H-82,W*0.5,H-58);
  ctx.quadraticCurveTo(W*0.78,H-36,W,H-64);
  ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
  const pebCols=['#c79e67','#a88358','#e0c392','#9e7c56','#d2aa74'];
  for(let i=0;i<24;i++){
   const px=26+i*48+(i%3)*7, py=H-22-(i%4)*8;
   ctx.fillStyle=pebCols[i%pebCols.length];
   ctx.beginPath();ctx.ellipse(px,py,15+(i%3)*4,8+(i%2)*3,(i%5-2)*0.12,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();

  // 摇曳水草（致敬绘本鱼缸里的水草）
  feedWeeds.forEach((w,idx)=>{
   ctx.save();
   const baseY=H-42;
   const sw=Math.sin(now/750*w.sway+idx*1.7)*18;
   ctx.strokeStyle=w.hue;ctx.lineWidth=6;ctx.lineCap='round';
   ctx.beginPath();
   ctx.moveTo(w.x,baseY);
   ctx.quadraticCurveTo(w.x+sw*0.5,baseY-w.h*0.5,w.x+sw,baseY-w.h);
   ctx.stroke();
   ctx.fillStyle=w.hue;
   for(let j=1;j<=w.leaves;j++){
    const t=j/(w.leaves+0.4);
    const lx=w.x+sw*t*t;
    const ly=baseY-w.h*t;
    const side=j%2===0?1:-1;
    ctx.save();ctx.translate(lx,ly);ctx.rotate(side*0.65+sw*0.008);
    ctx.beginPath();ctx.ellipse(side*13,0,15,6.5,0,0,Math.PI*2);ctx.fill();
    ctx.restore();
   }
   ctx.restore();
  });

  // 背景缓慢上升的小水泡
  ctx.save();
  feedAmbBubbles.forEach(b=>{
   b.y-=b.vy*dt;
   if(b.y<-16){b.y=H+12;b.x=Math.random()*W;}
   const bx=b.x+Math.sin(now/700+b.ph)*8;
   ctx.strokeStyle='rgba(225,250,255,0.34)';ctx.lineWidth=1.5;
   ctx.fillStyle='rgba(255,255,255,0.12)';
   ctx.beginPath();ctx.arc(bx,b.y,b.r,0,Math.PI*2);ctx.fill();ctx.stroke();
  });
  ctx.restore();
 }

 // 小红虫（蠕动 S 形红虫）
 function drawWorm(e,now){
  ctx.save();
  ctx.translate(e.x,e.y);
  ctx.scale(e.vx>=0?e.scale:-e.scale,e.scale);
  const ph=now/130+e.phase;
  const pts=[];
  for(let i=0;i<=6;i++){
   const px=-18+i*6;
   const py=Math.sin(ph+i*0.85)*6;
   pts.push([px,py]);
  }
  // 柔光外轮廓让低龄宝宝一眼看到
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle='rgba(255,245,210,0.65)';ctx.lineWidth=11;
  ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
  // 鲜红虫身
  ctx.strokeStyle='#ff435a';ctx.lineWidth=7.5;
  ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
  // 分节环纹
  ctx.strokeStyle='#c81d37';ctx.lineWidth=1.5;
  for(let i=1;i<6;i++){
   ctx.beginPath();ctx.moveTo(pts[i][0],pts[i][1]-3);ctx.lineTo(pts[i][0],pts[i][1]+3);ctx.stroke();
  }
  // 可爱小头部和小黑点眼睛
  const head=pts[6];
  ctx.fillStyle='#ff5e73';ctx.beginPath();ctx.arc(head[0]+2,head[1],4.8,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(head[0]+3.5,head[1]-1.2,1.6,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#2a1618';ctx.beginPath();ctx.arc(head[0]+4,head[1]-1.2,0.9,0,Math.PI*2);ctx.fill();
  ctx.restore();
 }

 // 小丰年虾（半透明橘金色小虾，带飘动小足）
 function drawShrimp(e,now){
  ctx.save();
  ctx.translate(e.x,e.y);
  ctx.scale(e.vx>=0?e.scale:-e.scale,e.scale);
  const ph=now/95+e.phase;
  ctx.rotate(Math.sin(ph*0.4)*0.14);
  // 柔和发光圈
  ctx.fillStyle='rgba(255,242,185,0.28)';
  ctx.beginPath();ctx.ellipse(0,0,22,13,0,0,Math.PI*2);ctx.fill();
  // 扇形小尾鳍
  ctx.fillStyle='#ff9a3c';
  ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(-23,-6);ctx.lineTo(-21,0);ctx.lineTo(-23,6);ctx.closePath();ctx.fill();
  // 弓形橘金虾身（分节）
  ctx.fillStyle='#ffb14a';ctx.strokeStyle='#e06c1f';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.ellipse(0,-1,15,6.8,-0.08,0,Math.PI*2);ctx.fill();ctx.stroke();
  // 半透明肚子高光
  ctx.fillStyle='rgba(255,245,215,0.65)';
  ctx.beginPath();ctx.ellipse(2,-3,8,2.5,-0.08,0,Math.PI*2);ctx.fill();
  // 划水小纤足
  ctx.strokeStyle='#ffd485';ctx.lineWidth=1.6;ctx.lineCap='round';
  for(let i=0;i<5;i++){
   const lx=-8+i*4.2, sw=Math.sin(ph+i*0.9)*3.5;
   ctx.beginPath();ctx.moveTo(lx,4);ctx.lineTo(lx-2+sw,11);ctx.stroke();
  }
  // 小触须 + 两颗黑溜溜眼睛
  ctx.strokeStyle='#ffe1a8';ctx.lineWidth=1.3;
  ctx.beginPath();ctx.moveTo(13,-2);ctx.quadraticCurveTo(21,-8,25,-5);ctx.stroke();
  ctx.beginPath();ctx.moveTo(13,1);ctx.quadraticCurveTo(20,5,24,4);ctx.stroke();
  ctx.fillStyle='#23140b';
  ctx.beginPath();ctx.arc(12,-3.2,2.1,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(12.6,-3.8,0.8,0,Math.PI*2);ctx.fill();
  ctx.restore();
 }

 // 小螃蟹（橘红色宽甲壳 + 咔嚓大钳子）
 function drawCrab(e,now){
  ctx.save();
  ctx.translate(e.x,e.y);
  const ph=now/130+e.phase;
  ctx.scale(e.scale,e.scale);
  ctx.rotate(Math.sin(ph*0.5)*0.07);
  // 轻微警示光环
  ctx.fillStyle='rgba(255,80,50,0.16)';
  ctx.beginPath();ctx.arc(0,0,34,0,Math.PI*2);ctx.fill();
  // 两侧横行小腿
  ctx.strokeStyle='#c9341d';ctx.lineWidth=3.2;ctx.lineCap='round';
  for(const s of [-1,1]){
   for(let j=0;j<3;j++){
    const ang=(j-1)*0.32+Math.sin(ph+j*1.4)*0.18;
    const x1=s*18, y1=4+j*4;
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x1+s*11,y1+4+Math.sin(ang)*5);ctx.lineTo(x1+s*16,y1+12+Math.sin(ang)*4);ctx.stroke();
   }
  }
  // 高举咔嚓双钳
  const snap=Math.abs(Math.sin(ph*0.7))*0.35;
  for(const s of [-1,1]){
   ctx.save();ctx.translate(s*20,-10);ctx.rotate(s*(-0.35+snap*0.5));
   ctx.strokeStyle='#d63a20';ctx.lineWidth=4.5;
   ctx.beginPath();ctx.moveTo(0,8);ctx.lineTo(s*5,-4);ctx.stroke();
   ctx.fillStyle='#eb4628';
   ctx.beginPath();ctx.arc(s*6,-10,8.5,s>0?0.35+snap:-Math.PI+0.35+snap,s>0?Math.PI*2-0.35-snap:Math.PI-0.35-snap);
   ctx.lineTo(s*6,-10);ctx.closePath();ctx.fill();
   ctx.restore();
  }
  // 宽圆红蟹壳
  ctx.fillStyle='#eb4b2c';ctx.strokeStyle='#a82510';ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(0,2,22,15,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,190,150,0.45)';
  ctx.beginPath();ctx.ellipse(-5,-3,10,5,-0.15,0,Math.PI*2);ctx.fill();
  // 竖起的两只眼柄
  for(const s of [-1,1]){
   ctx.strokeStyle='#b82c15';ctx.lineWidth=2.5;
   ctx.beginPath();ctx.moveTo(s*7,-11);ctx.lineTo(s*9,-19);ctx.stroke();
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s*9,-20,4.5,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#1f1410';ctx.beginPath();ctx.arc(s*9,-20,2.2,0,Math.PI*2);ctx.fill();
  }
  // 俏皮小眉毛
  ctx.strokeStyle='#7a1808';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.moveTo(-6,3);ctx.quadraticCurveTo(0,7,6,3);ctx.stroke();
  ctx.restore();
 }

 // 小龙虾（深红分节长身 + 长触须 + 剪刀大螯）
 function drawCrayfish(e,now){
  ctx.save();
  ctx.translate(e.x,e.y);
  ctx.scale(e.vx>=0?e.scale:-e.scale,e.scale);
  const ph=now/135+e.phase;
  ctx.rotate(Math.sin(ph*0.45)*0.07);
  // 轻微警示光环
  ctx.fillStyle='rgba(255,70,40,0.16)';
  ctx.beginPath();ctx.ellipse(2,0,38,24,0,0,Math.PI*2);ctx.fill();
  // 扇形尾片
  ctx.fillStyle='#b82018';
  ctx.beginPath();ctx.moveTo(-24,0);ctx.lineTo(-36,-10);ctx.lineTo(-33,0);ctx.lineTo(-36,10);ctx.closePath();ctx.fill();
  // 划水小步足
  ctx.strokeStyle='#b82018';ctx.lineWidth=2.2;ctx.lineCap='round';
  for(let i=0;i<4;i++){
   const lx=-8+i*5, sw=Math.sin(ph+i)*4;
   ctx.beginPath();ctx.moveTo(lx,6);ctx.lineTo(lx-3+sw,16);ctx.stroke();
  }
  // 分节龙虾身
  ctx.fillStyle='#d92f22';ctx.strokeStyle='#8e160e';ctx.lineWidth=1.8;
  for(let i=0;i<3;i++){
   ctx.beginPath();ctx.ellipse(-18+i*8,0,7.5,7.5+i*1,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  }
  // 龙虾头胸甲
  ctx.fillStyle='#e53b2c';
  ctx.beginPath();ctx.ellipse(8,-1,15,10.5,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,195,165,0.4)';
  ctx.beginPath();ctx.ellipse(6,-5,8,3.2,-0.1,0,Math.PI*2);ctx.fill();
  // 前方两把大螯
  const snap=Math.abs(Math.sin(ph*0.75))*0.32;
  for(const s of [-1,1]){
   ctx.save();ctx.translate(21,s*7);ctx.rotate(s*(0.28+snap*0.35));
   ctx.strokeStyle='#c22518';ctx.lineWidth=4;
   ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(10,0);ctx.stroke();
   ctx.fillStyle='#ec412e';
   ctx.beginPath();ctx.ellipse(14,s*-2,8,4.2,s*-0.2,0,Math.PI*2);ctx.fill();
   ctx.beginPath();ctx.ellipse(14,s*3.5,7,3.4,s*0.25,0,Math.PI*2);ctx.fill();
   ctx.restore();
  }
  // 长长摇摆触须
  ctx.strokeStyle='#ff8a6b';ctx.lineWidth=1.6;
  const wv=Math.sin(ph)*5;
  ctx.beginPath();ctx.moveTo(20,-6);ctx.quadraticCurveTo(32,-18+wv,42,-15+wv);ctx.stroke();
  ctx.beginPath();ctx.moveTo(20,-2);ctx.quadraticCurveTo(34,-8-wv,43,-4-wv);ctx.stroke();
  // 圆滚滚眼睛
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(17,-6.5,3.8,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#1b0f0a';ctx.beginPath();ctx.arc(18,-6.5,2,0,Math.PI*2);ctx.fill();
  ctx.restore();
 }

 // 画布左上角简洁成长进度条（标注 10 / 20 / 30 成长节点）
 function drawFeedProgress(){
  const bx=22, by=18, bw=268, bh=28;
  ctx.save();
  ctx.fillStyle='rgba(12,56,74,0.62)';
  drawRR(bx,by,bw,bh,14);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.45)';ctx.lineWidth=2;ctx.stroke();
  const pct=Math.max(0,Math.min(1,feedScore/FEED_GOAL));
  if(pct>0){
   const fg=ctx.createLinearGradient(bx,by,bx+bw,by);
   fg.addColorStop(0,'#ffca41');fg.addColorStop(0.55,'#ff7f3f');fg.addColorStop(1,'#ff4d79');
   ctx.fillStyle=fg;
   drawRR(bx+3,by+3,Math.max(18,(bw-6)*pct),bh-6,11);ctx.fill();
  }
  // 10 和 20 成长里程碑刻度（柔和短刻度，不遮挡文字）
  [10,20].forEach(m=>{
   const mx=bx+3+(bw-6)*(m/FEED_GOAL);
   ctx.strokeStyle='rgba(255,255,255,0.45)';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(mx,by+bh-8);ctx.lineTo(mx,by+bh-2);ctx.stroke();
  });
  ctx.fillStyle='#fff';ctx.font='700 15px "PingFang SC",system-ui,sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('🪱 '+feedScore+' / '+FEED_GOAL+'  ·  '+feedSizeLabel(feedScore),bx+bw/2,by+bh/2+0.5);
  ctx.restore();
 }

 function updateAndDraw(now){
  if(!active)return;
  const dt=Math.min(0.05,(now-(lastTs||now))/1000);
  lastTs=now;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  const rw=Math.round(W*dpr), rh=Math.round(H*dpr);
  if(cv.width!==rw||cv.height!==rh){cv.width=rw;cv.height=rh;}
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,W,H);

  // 1. 场景底图与关卡主体
  if(stage===1){
   const lv=HIDE_LEVELS[hideIdx];
   const bg=getImg(lv.img);
   if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,W,H);
   if(!hideFound){
    hideIdle+=dt;
    if(hideIdle>8&&!hideHint){hideHint=true;}
    if(hideHint){
     const cx=(lv.fish[0]+lv.fish[2])/2, cy=(lv.fish[1]+lv.fish[3])/2;
     const pulse=0.5+0.5*Math.sin(now/260);
     ctx.save();
     ctx.strokeStyle='rgba(255,77,121,'+(0.35+0.45*pulse)+')';
     ctx.lineWidth=4;
     ctx.setLineDash([10,8]);
     ctx.beginPath();
     ctx.arc(cx,cy,Math.max(lv.fish[2]-lv.fish[0],lv.fish[3]-lv.fish[1])*0.58+pulse*8,0,Math.PI*2);
     ctx.stroke();
     ctx.restore();
     if(Math.random()<dt*3.5)spawnBubbles(cx,cy-18,1,'rgba(255,255,255,0.92)');
    }
   }else if(hideSwim){
    hideSwim.t+=dt;
    const p=Math.min(1,hideSwim.t/1.6);
    // 原位置柔和光晕遮罩 + 游动逃走的小金鱼
    ctx.save();
    ctx.fillStyle='rgba(255,253,246,'+(Math.min(0.85,p*3)*Math.max(0,1-p*0.4))+')';
    ctx.beginPath();ctx.arc(hideSwim.startX,hideSwim.startY,58,0,Math.PI*2);ctx.fill();
    ctx.restore();
    const ease=p<0.25?(p/0.25*0.12):(0.12+Math.pow((p-0.25)/0.75,1.5)*0.88);
    hideSwim.x=hideSwim.startX+(W+140-hideSwim.startX)*ease;
    hideSwim.y=hideSwim.startY-Math.sin(p*Math.PI*2.2)*58-p*35;
    if(Math.random()<dt*18)spawnBubbles(hideSwim.x-42,hideSwim.y,1,'rgba(255,255,255,0.9)');
    drawFishSprite(heroImg,hideSwim.x,hideSwim.y,hideSwim.scale*(1+0.15*Math.sin(p*Math.PI)),1,-0.12*Math.cos(p*Math.PI*2.2),now/55);
   }
  }else if(stage===2){
   const sc=SWIM_SCENES[swimIdx];
   const bg=getImg(sc.img);
   if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,W,H);
   // 绘制可探索物品的柔光目标提示（未收集=闪亮金色小星星点，已收集=柔和绿色对勾徽章）
   const pulse=0.5+0.5*Math.sin(now/320);
   sc.items.forEach(([key,box])=>{
    const cx=(box[0]+box[2])/2, cy=(box[1]+box[3])/2;
    const done=swimFound.has(key);
    ctx.save();
    if(done){
     ctx.fillStyle='rgba(46,132,79,0.88)';
     ctx.beginPath();ctx.arc(box[2]-18,box[1]+18,14,0,Math.PI*2);ctx.fill();
     ctx.fillStyle='#fff';ctx.font='bold 16px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
     ctx.fillText('★',box[2]-18,box[1]+19);
    }else{
     ctx.strokeStyle='rgba(255,202,65,'+(0.45+0.4*pulse)+')';
     ctx.lineWidth=3.5;ctx.setLineDash([8,6]);
     drawRR(box[0]+4,box[1]+4,box[2]-box[0]-8,box[3]-box[1]-8,14);ctx.stroke();
     ctx.fillStyle='rgba(255,202,65,'+(0.7+0.3*pulse)+')';
     ctx.beginPath();ctx.arc(cx,cy,7+pulse*3,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
   });
   // 小金鱼丝滑游向目标
   const dx=swimFish.tx-swimFish.x, dy=swimFish.ty-swimFish.y;
   const dist=Math.hypot(dx,dy);
   const speedFactor=Math.min(1,dist/160);
   swimFish.vx+=(dx*6.2-swimFish.vx)*Math.min(1,dt*8);
   swimFish.vy+=(dy*6.2-swimFish.vy)*Math.min(1,dt*8);
   swimFish.x+=swimFish.vx*dt;
   swimFish.y+=swimFish.vy*dt;
   if(Math.abs(swimFish.vx)>18)swimFish.facing=swimFish.vx>0?1:-1;
   swimFish.bob+=dt*(4+speedFactor*7);
   if(dist>28&&Math.random()<dt*12)spawnBubbles(swimFish.x-swimFish.facing*44,swimFish.y+4,1,'rgba(255,255,255,0.85)');
   if(modal.hidden)checkSwimVisit(swimFish.x,swimFish.y,false);
   const tilt=Math.max(-0.28,Math.min(0.28,(swimFish.vy/360)*swimFish.facing));
   // 温柔投影
   ctx.save();ctx.fillStyle='rgba(40,30,15,0.12)';ctx.beginPath();ctx.ellipse(swimFish.x,swimFish.y+38,34,10,0,0,Math.PI*2);ctx.fill();ctx.restore();
   drawFishSprite(heroImg,swimFish.x,swimFish.y+Math.sin(swimFish.bob)*4,0.88,swimFish.facing,tilt,swimFish.bob*1.6);
  }else if(stage===3){
   const bg=getImg('pond_bg.webp');
   if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,W,H);
   // 轻微水波纹反光
   ctx.save();
   ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=2;
   for(let k=0;k<4;k++){
    const wy=210+k*105+Math.sin(now/900+k)*6;
    ctx.beginPath();ctx.moveTo(160+k*30,wy);ctx.quadraticCurveTo(576,wy+Math.sin(now/700+k)*10,980-k*30,wy);ctx.stroke();
   }
   ctx.restore();
   if(!pondWon){
    pondIdle+=dt;
    if(pondIdle>12&&!pondHint)pondHint=true;
   }
   const hero=pondFishes.find(f=>f.hero);
   pondFishes.forEach((f,idx)=>{
    f.phase+=dt*(pondWon?7:3.6);
    if(f.wiggle>0)f.wiggle=Math.max(0,f.wiggle-dt*3);
    if(pondWon){
     if(f.hero){
      f.x+=(W/2-f.x)*dt*2.8;
      f.y+=(365-f.y)*dt*2.8;
      f.scale+=(1.18-f.scale)*dt*2.5;
      if(Math.random()<dt*8)spawnBubbles(f.x,f.y-20,1,'#ff5c8a',true);
     }else{
      const ang=(idx/pondFishes.length)*Math.PI*2+now/1600;
      const rad=195+(idx%3)*46;
      const tx=W/2+Math.cos(ang)*rad, ty=365+Math.sin(ang)*rad*0.62;
      f.vx=(tx-f.x)*2.4;f.vy=(ty-f.y)*2.4;
      f.x+=f.vx*dt;f.y+=f.vy*dt;
     }
    }else{
     f.x+=f.vx*dt;f.y+=f.vy*dt;
     f.y+=Math.sin(f.phase*0.7)*8*dt;
     if(f.y<180){f.y=180;f.vy=Math.abs(f.vy);}
     if(f.y>562){f.y=562;f.vy=-Math.abs(f.vy);}
     const [minX,maxX]=pondBoundsAtY(f.y);
     if(f.x<minX){f.x=minX;f.vx=Math.abs(f.vx);}
     if(f.x>maxX){f.x=maxX;f.vx=-Math.abs(f.vx);}
     if(Math.random()<dt*0.25){
      f.vy+=(Math.random()-0.5)*18;
      f.vy=Math.max(-24,Math.min(24,f.vy));
     }
    }
    const facing=f.vx>=0?1:-1;
    const tilt=Math.max(-0.22,Math.min(0.22,(f.vy/90)*facing))+(f.wiggle?Math.sin(f.wiggle*25)*0.25:0);
    if(f.hero&&pondHint&&!pondWon){
     const pulse=0.5+0.5*Math.sin(now/240);
     ctx.save();
     ctx.strokeStyle='rgba(255,235,105,'+(0.5+0.45*pulse)+')';
     ctx.lineWidth=4;ctx.beginPath();ctx.arc(f.x,f.y,52*f.scale+pulse*8,0,Math.PI*2);ctx.stroke();
     ctx.restore();
     if(Math.random()<dt*4)spawnBubbles(f.x,f.y-20,1,'rgba(255,245,160,0.95)');
    }
     drawFishSprite(f.hero?heroImg:friendImg,f.x,f.y,f.scale,facing,tilt,f.phase);
    });
   }else{
    // ---- STAGE 4 主循环：水下吃小红虫 & 丰年虾 ----
    drawUnderwaterBg(now,dt);

    // 主角小金鱼跟随鼠标/手指平滑游动
    const dx=feedFish.tx-feedFish.x, dy=feedFish.ty-feedFish.y;
    const dist=Math.hypot(dx,dy);
    const spdF=Math.min(1,dist/150);
    feedFish.vx+=(dx*6.6-feedFish.vx)*Math.min(1,dt*8.5);
    feedFish.vy+=(dy*6.6-feedFish.vy)*Math.min(1,dt*8.5);
    feedFish.x=Math.max(44,Math.min(W-44,feedFish.x+feedFish.vx*dt));
    feedFish.y=Math.max(52,Math.min(H-50,feedFish.y+feedFish.vy*dt));
    if(Math.abs(feedFish.vx)>18)feedFish.facing=feedFish.vx>0?1:-1;
    feedFish.bob+=dt*(4.2+spdF*7.5);
    if(feedFish.invuln>0)feedFish.invuln=Math.max(0,feedFish.invuln-dt);
    if(feedFish.chomp>0)feedFish.chomp=Math.max(0,feedFish.chomp-dt*5.5);
    if(feedFish.growGlow>0)feedFish.growGlow=Math.max(0,feedFish.growGlow-dt);
    if(feedFish.shrinkDip>0)feedFish.shrinkDip=Math.max(0,feedFish.shrinkDip-dt*0.7);
    const desiredScale=Math.max(0.42,feedFish.targetScale-feedFish.shrinkDip);
    feedFish.scale+=(desiredScale-feedFish.scale)*Math.min(1,dt*7.5);
    if(dist>28&&Math.random()<dt*11){
     spawnBubbles(feedFish.x-feedFish.facing*44*feedFish.scale,feedFish.y+4,1,'rgba(225,250,255,0.85)');
    }

    // 更新并绘制所有水下生物 + 碰撞判定
    for(let i=feedEntities.length-1;i>=0;i--){
     const e=feedEntities[i];
     e.x+=e.vx*dt;
     e.y+=e.vy*dt+Math.sin(now/550+e.phase)*(e.isHazard?8:14)*dt;
     if(e.kind==='crab'){
      if(e.y<380){e.y=380;e.vy=Math.abs(e.vy);}
      if(e.y>568){e.y=568;e.vy=-Math.abs(e.vy);}
     }else if(e.kind==='crayfish'){
      if(e.y<110){e.y=110;e.vy=Math.abs(e.vy);}
      if(e.y>440){e.y=440;e.vy=-Math.abs(e.vy);}
     }else{
      if(e.y<78){e.y=78;e.vy=Math.abs(e.vy);}
      if(e.y>562){e.y=562;e.vy=-Math.abs(e.vy);}
     }
     // 游出屏幕边界则从另一侧或新位置重新进入
     if((e.vx>0&&e.x>W+75)||(e.vx<0&&e.x<-75)){
      feedEntities[i]=spawnFeedEntity(e.kind,false);
      continue;
     }

     // 碰撞检测（未通关且无弹窗时生效）
     if(!feedWon&&modal.hidden){
      const d=Math.hypot(feedFish.x-e.x,feedFish.y-e.y);
      const eatRad=44*feedFish.scale+e.r;
      const hitRad=30*feedFish.scale+e.r*0.7;
      if(!e.isHazard&&d<eatRad){
       // 吃到小红虫或小丰年虾 -> +1！
       const eatenKind=e.kind;
       const ex=e.x, ey=e.y;
       feedEntities[i]=spawnFeedEntity(eatenKind,false);
       if(feedHintId===e.id)feedHintId=0;
       const prevTier=Math.floor(feedScore/FEED_STEP);
       feedScore=Math.min(FEED_GOAL,feedScore+1);
       const newTier=Math.floor(feedScore/FEED_STEP);
       feedFish.chomp=1;
       feedFish.shrinkDip=0;
       feedFish.targetScale=feedScaleFor(feedScore);
       sfx.munch();
       spawnBubbles(ex,ey,6,eatenKind==='worm'?'rgba(255,160,180,0.95)':'rgba(255,225,140,0.95)');
       spawnScorePop(feedFish.x,feedFish.y-46*feedFish.scale,'+1','#fff36b','#1e6240');
       updateFeedHud();
       if(feedScore>=FEED_GOAL){
        feedWon=true;feedFish.growGlow=2.2;
        sfx.fanfare();playVoice('win_s4');
        spawnConfetti(105);
        spawnBubbles(feedFish.x,feedFish.y,16,'#ff5c8a',true);
        spawnPopup(feedFish.x,feedFish.y-76*feedFish.scale,lang==='en'?'🏆 30/30 You Win!':'🏆 吃够 30 只过关啦！','#d93860');
        setBanner('太棒啦！小金鱼吃够 30 只长得大大的，顺利过关啦！','Hooray! Your goldfish ate 30 yummy treats and won!');
        setTimeout(()=>{
         if(!active||stage!==4||!feedWon)return;
         showModal('🏆 第 4 关通关啦！','🏆 Stage 4 Complete!',
          '小金鱼吃够 30 只小红虫和小丰年虾，长成超级大金鱼啦！',
          'Your goldfish ate 30 red worms & baby shrimp and grew huge!',
          [['再玩一次水下吃虫','Play Underwater Feast Again','gfg-btn-primary',()=>initFeed()],
           ['回到第 1 关躲猫猫','Back to Stage 1','gfg-btn-ghost',()=>setStage(1)]]);
        },1150);
       }else if(newTier>prevTier){
        feedFish.growGlow=1.6;
        sfx.grow();playVoice('grow_up');
        spawnBubbles(feedFish.x,feedFish.y,14,'#ffec70',false);
        spawnBubbles(feedFish.x,feedFish.y-16,5,'#ff5c8a',true);
        spawnPopup(feedFish.x,feedFish.y-74*feedFish.scale,
         lang==='en'?('✨ Grew Bigger! ('+feedScore+'/30)'):('✨ 吃够 '+feedScore+' 只，长大一截啦！'),'#d93860');
        setBanner('哇！吃够 '+feedScore+' 只，小金鱼长大一截啦！继续加油吃到 30 只吧！',
         'Yay! '+feedScore+' eaten — your goldfish grew bigger! Keep going to 30!');
       }else{
        const foodZh=eatenKind==='worm'?'小红虫':'小丰年虾';
        const foodEn=eatenKind==='worm'?'red worm':'baby shrimp';
        setBanner('啊呜！吃掉一只'+foodZh+' (+1)，还差 '+(FEED_GOAL-feedScore)+' 只就过关啦！',
         'Yum! Ate a '+foodEn+' (+1) — '+(FEED_GOAL-feedScore)+' more to win!');
       }
       continue;
      }else if(e.isHazard&&feedFish.invuln<=0&&d<hitRad){
       // 碰到小螃蟹或小龙虾 -> -1，身体变小！
       feedFish.invuln=1.45;
       const pushA=Math.atan2(feedFish.y-e.y,feedFish.x-e.x);
       feedFish.vx=Math.cos(pushA)*280;
       feedFish.vy=Math.sin(pushA)*240;
       feedScore=Math.max(0,feedScore-1);
       feedFish.targetScale=feedScaleFor(feedScore);
       feedFish.shrinkDip=0.16;
       sfx.ouch();
       const nowMs=performance.now();
       if(nowMs-feedOuchAt>2800){feedOuchAt=nowMs;playVoice('ouch_crab');}
       spawnBubbles(feedFish.x,feedFish.y,8,'rgba(255,140,120,0.9)');
       spawnScorePop(feedFish.x,feedFish.y-46*feedFish.scale,'-1','#ff5252','#fff');
       const badZh=e.kind==='crab'?'小螃蟹':'小龙虾';
       const badEn=e.kind==='crab'?'little crab':'crayfish';
       spawnPopup(feedFish.x,feedFish.y-82*feedFish.scale,
        lang==='en'?('Ouch! '+badEn+' -1'):('哎呀！碰到'+badZh+'，变小啦 -1'),'#c22518');
       updateFeedHud();
       setBanner('哎呀！碰到'+badZh+'啦，-1 身体变小了，快躲开它去吃小红虫和丰年虾！',
        'Ouch! Bumped into a '+badEn+' (-1) and shrank! Dodge it and eat worms & shrimp!');
      }
     }

     // 提示高亮目标食物
     if(feedHintId===e.id&&!e.isHazard){
      const pulse=0.5+0.5*Math.sin(now/220);
      ctx.save();
      ctx.strokeStyle='rgba(255,240,120,'+(0.55+0.4*pulse)+')';ctx.lineWidth=3.5;
      ctx.beginPath();ctx.arc(e.x,e.y,28+pulse*7,0,Math.PI*2);ctx.stroke();
      ctx.restore();
     }

     if(e.kind==='worm')drawWorm(e,now);
     else if(e.kind==='shrimp')drawShrimp(e,now);
     else if(e.kind==='crab')drawCrab(e,now);
     else drawCrayfish(e,now);
    }

    // 成长光环
    if(feedFish.growGlow>0){
     ctx.save();
     const a=Math.min(1,feedFish.growGlow/1.2);
     ctx.strokeStyle='rgba(255,240,120,'+(a*0.85)+')';
     ctx.lineWidth=6;
     ctx.beginPath();ctx.arc(feedFish.x,feedFish.y,58*feedFish.scale+(1.6-feedFish.growGlow)*22,0,Math.PI*2);ctx.stroke();
     ctx.restore();
    }

    // 绘制主角小金鱼（受伤无敌期间轻微闪烁，吃虫时俏皮弹跳）
    const tilt=Math.max(-0.28,Math.min(0.28,(feedFish.vy/360)*feedFish.facing));
    const chompBoost=1+Math.sin(feedFish.chomp*Math.PI)*0.14;
    const blinkAlpha=feedFish.invuln>0?(Math.sin(now/55)>0?0.48:1):1;
    ctx.save();
    ctx.globalAlpha=blinkAlpha;
    drawFishSprite(heroImg,feedFish.x,feedFish.y+Math.sin(feedFish.bob)*4,feedFish.scale*chompBoost,feedFish.facing,tilt,feedFish.bob*1.6);
    ctx.restore();

    drawFeedProgress();
   }

  // 2. 物品高亮框
  for(let i=glows.length-1;i>=0;i--){
   const g=glows[i];g.life+=dt;
   if(g.life>=g.max){glows.splice(i,1);continue;}
   const a=1-g.life/g.max;
   ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=g.color;ctx.lineWidth=6;
   drawRR(g.box[0],g.box[1],g.box[2]-g.box[0],g.box[3]-g.box[1],16);ctx.stroke();
   ctx.restore();
  }

  // 3. 泡泡 / 爱心 / 彩带粒子
  for(let i=particles.length-1;i>=0;i--){
   const p=particles[i];p.life+=dt;
   if(p.life>=p.max){particles.splice(i,1);continue;}
   const k=p.life/p.max;
   if(p.kind==='confetti'){p.vy+=460*dt;p.rot+=p.vr*dt;}
   p.x+=p.vx*dt;p.y+=p.vy*dt;
   ctx.save();ctx.globalAlpha=1-k;
   if(p.kind==='bubble'){
    ctx.strokeStyle=p.color;ctx.lineWidth=2;ctx.fillStyle='rgba(255,255,255,0.28)';
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();ctx.stroke();
   }else if(p.kind==='heart'){
    ctx.fillStyle=p.color;ctx.font=(Math.round(p.r*2.2))+'px system-ui';ctx.textAlign='center';ctx.fillText('❤',p.x,p.y);
   }else{
    ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.color;
    ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*0.6);
   }
   ctx.restore();
  }

  // 4. 漂浮单词气泡
  for(let i=popups.length-1;i>=0;i--){
   const pp=popups[i];pp.life+=dt;
   if(pp.life>=pp.max){popups.splice(i,1);continue;}
   const k=pp.life/pp.max;
   const lift=Math.min(1,k*4)*14+k*18;
   const alpha=k>0.75?(1-(k-0.75)/0.25):1;
   ctx.save();ctx.globalAlpha=alpha;
   ctx.font='700 22px "PingFang SC",system-ui,sans-serif';
   const tw=ctx.measureText(pp.text).width;
   const pw=tw+32, ph=44, px=pp.x-pw/2, py=pp.y-lift-ph/2;
   ctx.shadowColor='rgba(40,25,10,0.18)';ctx.shadowBlur=14;ctx.shadowOffsetY=4;
   ctx.fillStyle='#fffdf7';drawRR(px,py,pw,ph,22);ctx.fill();
   ctx.shadowBlur=0;ctx.strokeStyle=pp.accent;ctx.lineWidth=2.5;ctx.stroke();
   ctx.fillStyle=pp.accent;ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(pp.text,pp.x,py+ph/2+1);
   ctx.restore();
  }

  // 5. 头顶 +1 / -1 弹跳分值动效
  for(let i=scorePops.length-1;i>=0;i--){
   const sp=scorePops[i];sp.life+=dt;
   if(sp.life>=sp.max){scorePops.splice(i,1);continue;}
   const k=sp.life/sp.max;
   const bounce=k<0.22?(0.55+k/0.22*0.65):(k<0.38?(1.2-(k-0.22)/0.16*0.2):1);
   const lift=k*64;
   const alpha=k>0.65?(1-(k-0.65)/0.35):1;
   ctx.save();
   ctx.globalAlpha=alpha;
   ctx.translate(sp.x,sp.y-lift);
   ctx.scale(bounce,bounce);
   ctx.font='900 34px "PingFang SC",system-ui,sans-serif';
   ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.lineWidth=6;ctx.strokeStyle=sp.stroke;ctx.lineJoin='round';
   ctx.strokeText(sp.text,0,0);
   ctx.fillStyle=sp.fill;
   ctx.fillText(sp.text,0,0);
   ctx.restore();
  }

  rafId=requestAnimationFrame(updateAndDraw);
 }

 // 顶部按钮绑定
 q('#gfgHome').onclick=()=>{location.hash='home'};
 tabBtns.forEach((b,i)=>{b.onclick=()=>setStage(i+1)});
 btnEn.onclick=()=>{
  if(lang==='en')return;lang='en';
  btnEn.setAttribute('aria-pressed','true');btnZh.setAttribute('aria-pressed','false');
  renderSubBar();
  if(stage===1)setBanner('小金鱼躲在画面里啦，点一点把它找出来！','Where is the goldfish? Tap to find it!');
  else if(stage===2)setBanner('移动鼠标或拖动小金鱼，游到物品前听英文集星星！','Guide the goldfish to each item to hear its word & collect stars!');
  else if(stage===3)setBanner('在游动的鱼群里，找出「眼睛带白圈」的主角小金鱼！','Spot our special goldfish with the white ring around its eye!');
  else setBanner('移动鼠标或手指带小金鱼吃小红虫和小丰年虾！每吃 10 只长大一截，吃够 30 只过关，躲开小螃蟹和小龙虾哦！','Swim to eat red worms & baby shrimp! Grow bigger every 10, reach 30 to win — watch out for crabs & crayfish!');
 };
 btnZh.onclick=()=>{
  if(lang==='zh')return;lang='zh';
  btnEn.setAttribute('aria-pressed','false');btnZh.setAttribute('aria-pressed','true');
  renderSubBar();
  if(stage===1)setBanner('小金鱼躲在画面里啦，点一点把它找出来！','Where is the goldfish? Tap to find it!');
  else if(stage===2)setBanner('移动鼠标或拖动小金鱼，游到物品前听中文集星星！','Guide the goldfish to each item to hear its word & collect stars!');
  else if(stage===3)setBanner('在游动的鱼群里，找出「眼睛带白圈」的主角小金鱼！','Spot our special goldfish with the white ring around its eye!');
  else setBanner('移动鼠标或手指带小金鱼吃小红虫和小丰年虾！每吃 10 只长大一截，吃够 30 只过关，躲开小螃蟹和小龙虾哦！','Swim to eat red worms & baby shrimp! Grow bigger every 10, reach 30 to win — watch out for crabs & crayfish!');
 };
 btnHint.onclick=()=>{
  sfx.bloop();
  if(stage===1&&!hideFound){
   hideHint=true;
   const b=HIDE_LEVELS[hideIdx].fish;
   spawnBubbles((b[0]+b[2])/2,(b[1]+b[3])/2,10,'rgba(255,255,255,0.95)');
  }else if(stage===2){
   const sc=SWIM_SCENES[swimIdx];
   const next=sc.items.find(([k])=>!swimFound.has(k));
   if(next){
    const b=next[1];
    swimFish.tx=(b[0]+b[2])/2;swimFish.ty=(b[1]+b[3])/2;
    spawnGlow(b,'#ffca41',1.5);
   }
  }else if(stage===3&&!pondWon){
   pondHint=true;
   const h=pondFishes.find(f=>f.hero);
   if(h)spawnBubbles(h.x,h.y-15,10,'rgba(255,245,160,0.95)');
  }else if(stage===4&&!feedWon){
   let best=null, bestD=Infinity;
   feedEntities.forEach(e=>{
    if(!e.isHazard&&e.x>40&&e.x<W-40){
     const d=Math.hypot(e.x-feedFish.x,e.y-feedFish.y);
     if(d<bestD){bestD=d;best=e;}
    }
   });
   if(best){
    feedHintId=best.id;
    feedFish.tx=best.x;feedFish.ty=best.y;
    spawnBubbles(best.x,best.y,8,'rgba(255,245,140,0.95)');
   }
  }
 };

 return {
  open(s){
   active=true;
   document.title=lang==='en'?'Find the Goldfish · Game':'寻找小金鱼 · 互动小游戏';
   setStage(s>=1&&s<=4?s:1);
   lastTs=0;
   if(rafId)cancelAnimationFrame(rafId);
   rafId=requestAnimationFrame(updateAndDraw);
  },
  close(){
   active=false;
   stopVoice();
   if(hideNextTimer){clearTimeout(hideNextTimer);hideNextTimer=0;}
   if(rafId){cancelAnimationFrame(rafId);rafId=0;}
   hideModal();
  },
  onKey(e){
   if(stage===1&&e.key==='ArrowRight'&&hideIdx<HIDE_LEVELS.length-1)initHide(hideIdx+1);
   if(stage===1&&e.key==='ArrowLeft'&&hideIdx>0)initHide(hideIdx-1);
  }
 };
};
})();
