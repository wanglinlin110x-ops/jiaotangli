/* 集章和奖励使用产品 HTML 的规则，界面依据两个指定 Figma 画板。 */
const PAGE_ASSETS = {
  jar:'assets/5633960482d8e70e977e.webp', medal:'assets/08b0beec59c74fd279c9.webp', artwork:'assets/c5ef652ff6c573d2c543.webp', qr:'assets/76e191b2e23fe8213643.svg', gift:'assets/454cce4d77983912a465.svg',
  art:'assets/7a721dc518718a0a62c0.svg', sheep:'assets/0307be8dff4ce2e8b2c4.svg', candy:'assets/03bbaa78c7ad156d4cf6.svg', star:'assets/98f093205fa2a4141795.svg', frame:'assets/43631d3057c1061bb8f3.svg', shop:'assets/60ed4bfe203b1b13c213.svg', home:'assets/7a721dc518718a0a62c0.svg'
};
const BOOK_COLORS=['#cbdce6','#ded5e7','#d5e0d0','#cbdce6','#f4cfd6'];
const REWARD_COLORS=['#f3f1e9','#cbdce6','#f4d7be','#ded5e7','#d5e0d0'];
const SHARE_CAPTION='把日子过得有声有色，把2027过得甜一点。\n在首钢园焦塘里，把一路的小发现收藏成了我的城市入画。\n把这幅画分享出去，送出一份新年祝福，也给自己的2027添点好运。愿新的一年，想见的人常见，期待的好事慢慢发生。\n#焦塘里新年开街 #收集一罐新年甜 #首钢园 #我的2027好运开场';
const PRIZES=['新年惊喜礼','小羊纪念礼','谢谢参与','冬日小礼物','谢谢参与','甜蜜纪念礼','谢谢参与','新年好运礼'];
const REWARDS_STORAGE='jtli-home-rewards-v1';
let rewardData=readStorage(REWARDS_STORAGE,{});
if(!rewardData||typeof rewardData!=='object'||Array.isArray(rewardData))rewardData={};
rewardData={claimed:!!rewardData.claimed,redeemed:!!rewardData.redeemed,awarded:Array.isArray(rewardData.awarded)?rewardData.awarded.filter(n=>Number.isInteger(n)&&n>=0&&n<5):[],records:Array.isArray(rewardData.records)?rewardData.records.filter(r=>r&&PRIZES.includes(r.prize)&&typeof r.time==='string'):[]};
let activePage='home';
let previewRewards=true;
let openBooks=new Set([JiaotangliHome.getState().routeIndex]);
const pageScrollPositions={home:0,stamps:0,rewards:0};
const dialog=$('#app-dialog');
let dialogState=null;
let drawBusy=false;
let dialogTrigger=null;
const esc=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function doneIds(){return new Set(JiaotangliHome.getState().completedTaskIds);}
function routeDoneCount(index){const done=doneIds();return ROUTES[index].tasks.filter(task=>done.has(task.id)).length;}
function routeIsComplete(index){return routeDoneCount(index)===ROUTES[index].tasks.length;}
function awardRoutes(){for(let i=0;i<5;i++)if(routeIsComplete(i)&&!rewardData.awarded.includes(i))rewardData.awarded.push(i);persist(REWARDS_STORAGE,rewardData);}
function lotteryAvailable(){awardRoutes();return Math.max(0,rewardData.awarded.length-rewardData.records.length);}
function brandMarkup(){return '<div class="page-brand"><div class="brand-ribbon" aria-hidden="true"></div><img class="brand-logo" src="assets/7945f586904a3bdc7d0a.webp" width="243" height="52" alt="焦塘里 CARAMEL POOL"></div>';}
function miniJar(){return `<img class="route-mini-jar" src="${PAGE_ASSETS.jar}" width="96" height="116" alt="路线糖罐">`;}
function iconFor(task){return NIGHT_TASKS.find(t=>t.id===task.id)?.candyAsset||PAGE_ASSETS[task.icon]||PAGE_ASSETS.art;}
function sharePrompt(){return `<section class="share-prompt"><small class="share-tag">✦ 重点推荐 · 新年好运仪式</small><h3>把这份甜分享出去，<br>给2027添点好运。</h3><p>送出一份祝福，也给自己的新年一个好开头。</p><div class="share-copy-head"><span>分享作品，开启2027年好运</span><button data-app-action="copy-caption">复制</button></div><p>${esc(SHARE_CAPTION)}</p><button class="text-link" data-destination="share">查看分享方式与奖励 ↗</button></section>`;}
function renderStamps(){
  const done=doneIds(),total=ROUTES.reduce((sum,r)=>sum+r.tasks.length,0),completedRoutes=ROUTES.filter((_,i)=>routeIsComplete(i)).length;
  $('#stamps-page').innerHTML=brandMarkup()+`<div class="page-body"><h1 class="page-title">把一路的甜，<br>贴进我的手账。♡</h1><p class="page-intro">每一站一枚贴纸，每一条路一页纪念。</p><div class="journal-totals"><span>已收藏 ${done.size} / ${total} 枚点位章</span><span>路线纪念 ${completedRoutes} / 5</span></div><div class="page-heading"><h2>我的路线分册</h2><small>点开一页，看看这一路的收藏 ↘</small></div>${ROUTES.map((route,index)=>{
    const collected=routeDoneCount(index),complete=routeIsComplete(index);
    return `<details class="journal-book" data-book-index="${index}" ${openBooks.has(index)?'open':''} style="--book-color:${BOOK_COLORS[index]}"><summary>${miniJar()}<div class="book-heading"><small>${esc(route.tag)}</small><h3>${esc(route.name)}</h3><p>点位章 ${collected} / ${route.tasks.length} · 路线章 ${complete?'已点亮':'待解锁'}</p></div><span class="book-chevron" aria-hidden="true"></span></summary><div class="journal-body"><div class="journal-caption"><span>这一页的小小发现</span><span>${collected} 枚已收藏</span></div><div class="journal-grid">${route.tasks.map(task=>{
      const unlocked=done.has(task.id);
      return `<button class="stamp-tile${unlocked?' collected':''}${task.name.length>5?' long':''}" ${unlocked?`data-app-action="view-badge" data-id="${esc(task.id)}"`:`data-destination="task" data-task-id="${esc(task.id)}"`}><img src="${iconFor(task)}" width="64" height="64" alt=""><strong>${esc(task.name)}</strong><small>${unlocked?'已收藏 · 查看':'待发现 · 去打卡'}</small><span>/ 2027</span></button>`;
    }).join('')}</div><div class="route-keepsake${complete?' lit':''}"><img class="route-medal" src="${PAGE_ASSETS.medal}" width="100" height="112" alt="路线数字徽章${complete?'已点亮':'待解锁'}"><div class="keepsake-copy"><small>这一程的纪念</small><h3>路线数字徽章</h3><p>${complete?'整罐甜已收齐，路线章已点亮。':'集齐本页所有点位章，即可点亮。'}</p><button class="text-link" ${complete?`data-app-action="route-badge" data-index="${index}"`:`data-app-action="continue-route" data-index="${index}"`}>${complete?'查看路线章 ↗':'继续这一程 ↗'}</button></div></div><div class="journal-foot"><span>工业的硬，生活的甜。</span><span>把喜欢的，慢慢收好</span></div></div></details>`;
  }).join('')}<p class="page-note center">愿这些小小的发现，成为新年的好回忆。</p></div>`;
}
function rewardWindow(now=new Date()){
  const time=now.getTime();return time<Date.parse('2026-12-31T00:00:00+08:00')?'upcoming':time>=Date.parse('2027-01-04T00:00:00+08:00')?'expired':'open';
}
function mainRewardStatus(){
  if(previewRewards)return '待核销';
  if(rewardWindow()==='expired')return '已过期';
  if(rewardData.redeemed)return '已核销';
  if(!routeIsComplete(0))return '未达成';
  if(rewardWindow()==='upcoming')return '未到领取时间';
  return rewardData.claimed?'待核销':'待领取';
}
function renderRewards(){
  const ready=routeIsComplete(0),status=mainRewardStatus(),canShow=previewRewards||routeIsComplete(0)&&rewardWindow()==='open'&&status!=='已核销';
  $('#rewards-page').innerHTML=brandMarkup()+`<div class="page-body"><h1 class="page-title">把这一趟的甜，<br>带回家。</h1><p class="page-intro">一幅作品、一份路线纪念，再收下一点新年惊喜。</p><details class="reward-fold" open><summary><h2>城市入画</h2><small>留住这一刻的相遇</small><span class="fold-chevron" aria-hidden="true"></span></summary><div class="artwork-card"><${ready?'button':'div'} class="artwork-card-entry" ${ready?'data-app-action="view-artwork" aria-label="查看城市入画作品图"':''}><div class="artwork-thumb${ready?' ready':''}">${ready?`<img src="${PAGE_ASSETS.artwork}" width="144" height="220" alt="我的城市入画作品">`:`<img src="${PAGE_ASSETS.art}" width="64" height="64" alt=""><small>待生成</small>`}</div><div class="artwork-copy"><small>${ready?'我的数字作品':'作品待生成'}</small><h3>我的城市入画</h3><p>${ready?'把焦塘里的相遇，收藏成一幅新年作品。':'完成「收集一罐新年甜」主线，生成你的新年作品。'}</p></div></${ready?'button':'div'}><div class="artwork-footer"><span>${ready?'打开作品图，保存你的新年纪念':'主线完成后，作品将在这里解锁'}</span>${ready?'<button class="text-link" data-app-action="view-artwork">查看作品 ↗</button>':''}</div>${ready?sharePrompt():''}</div></details><button class="my-lottery" data-app-action="open-lottery"><img src="${PAGE_ASSETS.gift}" width="40" height="40" alt=""><span class="my-lottery-copy"><strong>我的抽奖</strong><small>把路线的甜，换成新年小惊喜</small></span><span class="lottery-count"><b>${lotteryAvailable()}</b><small>次机会</small></span><span class="arrow" aria-hidden="true">↗</span></button><details class="reward-fold" open><summary><h2>路线奖励</h2><small>每一罐收齐，都值得纪念</small><span class="fold-chevron" aria-hidden="true"></span></summary><div class="reward-content"><div class="reward-mode" role="group" aria-label="主线奖励展示模式"><button data-app-action="reward-preview" aria-pressed="${previewRewards}">主线状态示例</button><button data-app-action="reward-actual" aria-pressed="${!previewRewards}">我的奖励</button></div><article class="main-reward"><span class="main-reward-status">${status}</span>${miniJar()}<div class="main-reward-copy"><small>焦塘里主线</small><h3>收集一罐新年甜</h3><p>领取：12.31—1.3 日</p></div><button class="main-reward-action" data-app-action="route-coupon" ${!canShow&&status!=='已核销'?'disabled':''}>${status==='已核销'?'查看核销记录':status==='已过期'?'已过期':'出示核销码'}</button></article>${ROUTES.slice(1).map((route,i)=>`<article class="digital-reward" style="--reward-color:${REWARD_COLORS[i+1]}">${miniJar()}<div><small>${esc(route.tag)}</small><h3>${esc(route.name)}</h3><p>路线数字纪念</p></div></article>`).join('')}<p class="page-note">${previewRewards?'状态示例仅展示主线核销，不代表实际领取记录。':'仅「收集一罐新年甜」提供线下核销码，其他路线展示数字纪念。'}</p></div></details><p class="page-note center">愿每一次出发，都有甜甜的回响。</p></div>`;
}
function showPage(page,reset=false){
  if(!['home','stamps','rewards'].includes(page))return;
  const scroller=$('#page-scroll');pageScrollPositions[activePage]=scroller.scrollTop;
  activePage=page;
  if(page==='stamps'){if(!$('#stamps-page').childElementCount)openBooks.add(JiaotangliHome.getState().routeIndex);renderStamps();}
  if(page==='rewards')renderRewards();
  document.querySelectorAll('[data-page]').forEach(section=>section.hidden=section.dataset.page!==page);
  document.querySelectorAll('.bottom-bar nav button').forEach(button=>{
    const match=(page==='home'&&button.hasAttribute('data-home'))||button.dataset.destination===page;
    if(match)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  });
  scroller.scrollTop=reset?0:pageScrollPositions[page];
  window.dispatchEvent(new CustomEvent('jiaotangli:pagechange',{detail:{page}}));
}
function openDialog(type,extra={}){
  if(['lottery','lottery-guide','lottery-result','coupon','artwork'].includes(type))return;
  if(!dialog.open)dialogTrigger=document.activeElement;
  dialogState={type,...extra};renderDialog();if(!dialog.open)dialog.showModal();
}
function closeDialog(){dialog.querySelectorAll('video').forEach(v=>v.pause());if(dialog.open)dialog.close();dialogState=null;}
function dialogButton(text,action,secondary=false,attrs=''){return `<button class="dialog-button${secondary?' secondary':''}" data-app-action="${action}" ${attrs}>${text}</button>`;}
function renderDialog(){
  if(!dialogState)return;
  const state=dialogState;dialog.dataset.routeTheme=(state.index===1||NIGHT_TASKS.some(t=>t.id===state.id))?'night':'';let html='<button class="dialog-close" data-app-action="close-dialog" aria-label="关闭">×</button>';
  if(state.type==='route-coming-soon'){
    html+='<h2>温馨提示</h2><p>内容暂未开放，敬请期待</p>'+dialogButton('我知道了','close-dialog');
  }else if(state.type==='badge'){
    const ri=ROUTES.findIndex(route=>route.tasks.some(task=>task.id===state.id)),route=ROUTES[ri],task=route.tasks.find(task=>task.id===state.id),ci=route.tasks.indexOf(task);
    html+=`<img class="modal-icon" src="${iconFor(task)}" alt=""><h2>打卡完成</h2><h3>${esc(task.name)} · 数字徽章</h3><p>一层${ri===1?'天空蓝':['杏橘色','甜粉色','薄荷绿','浅紫色','天空蓝','甜粉色'][ci]}的糖块，已经铺进这条路线的糖罐。<br>当前收集 ${routeDoneCount(ri)} / ${route.tasks.length} 层糖。</p>${task.id==='sheep'?'<p>大羊的正确尺寸：17米</p>':''}<button class="text-link" data-destination="poster" data-task-id="${task.id}">查看打卡海报</button>${dialogButton('下一站 →','next-station',true,`data-index="${ri}"`)}`;
  }else if(state.type==='route-badge'){
    const route=ROUTES[state.index];html+=`<h2>这罐甜，收齐了！</h2><img class="modal-icon" src="${PAGE_ASSETS.medal}" alt="路线数字徽章已点亮"><h3>${esc(route.name)}</h3><p>本路线全部${route.tasks.length}个点位已完成。</p><h3>+1 次抽奖机会</h3><p>本路线已为你获得 1 次机会<br>当前剩余 ${lotteryAvailable()} 次，重复查看不重复增加</p>${dialogButton('去抽奖 ↗','open-lottery')}${state.index===0?dialogButton('查看我的城市入画','view-artwork'):dialogButton('查看路线海报','deferred-route-poster',true)}${dialogButton('返回首页','go-home',true)}`;
  }else if(state.type==='coupon'){
    html+=`<h2>出示核销码</h2><h3>收集一罐新年甜</h3><p>领取时间：12.31—1.3 日</p><p>已领取 · 待现场核销</p><img class="dialog-qr" src="${PAGE_ASSETS.qr}" width="170" height="170" alt="主线奖励演示核销二维码"><p class="dialog-code">路线演示码 01</p><p>请向现场工作人员出示此二维码。<br>扫码核验后领取对应路线奖励。</p><p class="small-note">演示核销码，不代表真实领取凭证。<br>正式奖品、兑换时间和地点以活动公告为准。</p>${state.preview?'<p class="small-note">状态示例，不会创建实际领取记录。</p>':dialogButton('演示核销完成','redeem-route')}${dialogButton('返回奖励','close-dialog',true)}`;
  }else if(state.type==='redeemed'){
    html+=`<h2>✓ 已核销</h2><h3>收集一罐新年甜</h3><p>领取时间：12.31—1.3 日<br>核销状态：已完成</p><p>该路线奖励已核销，无法再次使用核销码。</p><p class="small-note">此处记录的是本地原型的核销演示。</p>${dialogButton('返回奖励','close-dialog',true)}`;
  }else if(state.type==='poster'){html+=`<h2>我的打卡海报</h2><img class="dialog-image" src="${esc(state.image)}" alt="打卡海报">${dialogButton('保存海报','save-poster',true)}`;
  }else if(state.type==='artwork'){
    html+=`<h2>把今天，画进新年。</h2><img class="dialog-image" src="${PAGE_ASSETS.artwork}" alt="城市入画作品图"><p>愿我们常常相见<br>城市入画效果示意 · 正式生成效果待确认</p>${sharePrompt()}${dialogButton('保存完整作品','save-artwork',true)}`;
  }else if(state.type==='lottery-guide'){
    html+=`<h2>再收一罐甜，多一次惊喜</h2><p>还有路线未完成，完成后可以获得更多抽奖次数，加大中奖几率</p><h3>当前可用 ${lotteryAvailable()} 次抽奖机会</h3>${dialogButton('去完成路线','go-home')}${dialogButton('先去抽奖','show-lottery',true)}`;
  }else if(state.type==='lottery'){
    const positions=[1,2,3,6,9,8,7,4];html+=`<h2>给新年，一点小惊喜。</h2><p>每收齐一条已开放路线，就多一次期待。</p><h3>我的剩余抽奖次数 ${lotteryAvailable()} 次</h3><h3>把好运，也收进这一罐</h3><div class="lottery-grid">${PRIZES.map((prize,i)=>`<div class="lottery-prize" style="grid-area:${Math.floor((positions[i]-1)/3)+1}/${(positions[i]-1)%3+1}"><strong>${prize}</strong>${prize==='谢谢参与'?'':'<small>奖品示意</small>'}</div>`).join('')}<button class="lottery-prize lottery-trigger" data-app-action="draw-lottery" ${drawBusy||lotteryAvailable()===0?'disabled':''}>${drawBusy?'好运转动中':'抽一次'}<small>消耗 1 次机会</small></button></div><h3>怎样获得更多机会？</h3><p>每完成一条已开放路线，获得 1 次抽奖机会。重复查看徽章不会重复增加次数。</p>${dialogButton('去完成路线 ↗','go-home',true)}<p class="small-note">次数及奖品为原型演示规则，以最终活动公告为准。</p><h3>我的抽奖记录</h3>${rewardData.records.length?rewardData.records.slice().reverse().map(record=>`<div class="lottery-record"><span>${record.prize}</span><small>${new Date(record.time).toLocaleDateString('zh-CN',{timeZone:'Asia/Shanghai'})}</small></div>`).join(''):'<p>还没有抽奖记录，等一份新年小惊喜。</p>'}`;
  }else if(state.type==='lottery-result'){
    html+=`<h2>${state.prize==='谢谢参与'?'这一次，也收下好心情':state.prize}</h2><p>${state.prize==='谢谢参与'?'谢谢参与，继续收集路线，迎接下一次惊喜。':'恭喜收下一份新年惊喜！'}</p><p class="small-note">抽奖结果为本地原型演示，不发放真实奖品。</p><p>剩余抽奖次数：${lotteryAvailable()} 次</p>${dialogButton('收下这份心情','show-lottery')}`;
  }
  const resultRoute=state.index??ROUTES.findIndex(r=>r.tasks.some(t=>t.id===state.id));dialog.style.setProperty('--result-theme',['#b6a9d0','#6bbde3','#7abf99','#f7b37b','#ef9eb1'][Math.max(0,resultRoute)]);
  const content=$('.dialog-content');content.innerHTML=html;
  const result=['badge','route-badge','redeemed','lottery-result','lottery-guide'].includes(state.type);
  dialog.classList.toggle('dialog-result',result);
  dialog.style.setProperty('--result-scale',String(document.querySelector('#phone-stage').clientWidth/750));
  if(result){
    const close=content.querySelector('.dialog-close'),title=content.querySelector('h2');
    content.querySelector('.modal-icon')?.remove();
    const bubble=document.createElement('div');bubble.className='result-bubble';
    bubble.innerHTML='<div class="result-bubble-art"><img src="assets/2c756cd82a2d02476f43.svg" alt=""></div><div class="result-heading"></div>';
    bubble.querySelector('.result-heading').append(title);
    const card=document.createElement('section');card.className='result-card';card.tabIndex=-1;card.setAttribute('autofocus','');
    card.innerHTML='<div class="result-video-media"><img class="result-video-last" src="assets/f507133010e6766a3890.webp" alt="糖块动画结束画面"><video class="result-video" src="assets/4b98772ccac2aa680849.mp4" poster="assets/dc69eb4c74900e7c976b.webp" muted autoplay playsinline preload="auto" aria-label="打卡成功糖块动画"></video></div><div class="result-body"></div>';const video=card.querySelector('video');video.muted=true;video.defaultPlaybackRate=1.5;video.playbackRate=1.5;video.addEventListener('ended',()=>{video.pause();video.parentElement.classList.add('is-ended');});queueMicrotask(()=>video.play().catch(()=>video.parentElement.classList.add('is-ended')));
    card.querySelector('.result-body').append(...[...content.children].filter(node=>node!==close));const subtitle=card.querySelector('.result-body>h3'),description=subtitle?.nextElementSibling;if(subtitle&&description?.tagName==='P'){const copy=document.createElement('div');copy.className='result-copy';subtitle.before(copy);copy.append(subtitle,description);if(state.type==='badge')description.querySelectorAll('br').forEach(br=>br.replaceWith(document.createTextNode(' ')));}
    close.innerHTML='<img src="assets/b9617ee74531c388c64f.svg" alt="">';
    content.replaceChildren(bubble,card,close);
  }
  dialog.scrollTop=0;
}
function openLottery(){openDialog(ROUTES.some((_,i)=>!routeIsComplete(i))?'lottery-guide':'lottery');}
function drawLottery(){
  if(drawBusy||lotteryAvailable()===0)return;
  const prize=PRIZES[Math.floor(Math.random()*PRIZES.length)];rewardData.records.push({prize,time:new Date().toISOString()});persist(REWARDS_STORAGE,rewardData);drawBusy=true;renderDialog();renderRewards();
  setTimeout(()=>{drawBusy=false;if(dialog.open&&dialogState?.type==='lottery')openDialog('lottery-result',{prize});},1600);
}
async function copyCaption(){
  try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(SHARE_CAPTION);else{const input=document.createElement('textarea');input.value=SHARE_CAPTION;input.style.position='fixed';input.style.opacity='0';(dialog.open?dialog:document.body).append(input);input.select();const ok=document.execCommand('copy');input.remove();if(!ok)throw new Error('copy');}notify('分享文案与话题已复制');}catch{notify('暂时无法自动复制，请长按文案复制');}
}
function routeCoupon(){
  if(previewRewards)return openDialog('coupon',{preview:true});
  if(rewardData.redeemed)return openDialog('redeemed');
  if(!routeIsComplete(0)||rewardWindow()!=='open')return;
  rewardData.claimed=true;persist(REWARDS_STORAGE,rewardData);renderRewards();openDialog('coupon',{preview:false});
}
window.addEventListener('jiaotangli:navigate',event=>{if(['home','stamps','rewards'].includes(event.detail.page)){event.preventDefault();if(dialog.open)closeDialog();showPage(event.detail.page);}});
window.addEventListener('jiaotangli:progresschange',()=>{awardRoutes();if(activePage==='stamps')renderStamps();if(activePage==='rewards')renderRewards();});
document.addEventListener('toggle',event=>{const el=event.target;if(!el.isConnected||!el.matches('details[data-book-index]'))return;const i=Number(el.dataset.bookIndex);if(el.open)openBooks.add(i);else openBooks.delete(i);},true);
document.addEventListener('click',event=>{
  if(event.target.closest('[data-home]')){event.preventDefault();event.stopImmediatePropagation();showPage('home',activePage==='home');return;}
  const control=event.target.closest('[data-app-action]');if(!control||control.disabled)return;
  const action=control.dataset.appAction,index=Number(control.dataset.index);
  if(action==='close-dialog')closeDialog();
  else if(action==='view-badge')openDialog('badge',{id:control.dataset.id});
  else if(action==='route-badge')openDialog('route-badge',{index});
  else if(action==='continue-route'){JiaotangliHome.selectRoute(index);navigate('route-detail');}
  else if(action==='next-station'){const task=ROUTES[index].tasks.find(t=>!doneIds().has(t.id));if(task){closeDialog();navigate('task',task.id);}else openDialog('route-badge',{index});}
  else if(action==='reward-preview'||action==='reward-actual'){const top=$('#page-scroll').scrollTop;previewRewards=action==='reward-preview';renderRewards();$('#page-scroll').scrollTop=top;}
  else if(action==='route-coupon')routeCoupon();
  else if(action==='redeem-route'){if(dialogState?.type!=='coupon'||dialogState.preview||rewardWindow()!=='open'||!routeIsComplete(0))return;rewardData.redeemed=true;persist(REWARDS_STORAGE,rewardData);renderRewards();openDialog('redeemed');}
  else if(action==='view-artwork'){if(routeIsComplete(0))openDialog('artwork');}
  else if(action==='save-poster'){if(!dialogState?.image)return;const link=document.createElement('a');link.href=dialogState.image;link.download='焦塘里-打卡海报.png';link.click();}
  else if(action==='save-artwork'){if(!routeIsComplete(0))return;const link=document.createElement('a');link.href=PAGE_ASSETS.artwork;link.download='焦塘里-城市入画.png';document.body.append(link);link.click();link.remove();}
  else if(action==='copy-caption')copyCaption();
  else if(action==='open-lottery')openLottery();
  else if(action==='show-lottery')openDialog('lottery');
  else if(action==='draw-lottery')drawLottery();
  else if(action==='go-home'){closeDialog();showPage('home',true);}
  else if(action==='deferred-route-poster')navigate('route-poster');
},true);
dialog.addEventListener('close',()=>{dialogState=null;if(dialogTrigger?.isConnected)dialogTrigger.focus({preventScroll:true});});
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog();});
window.JiaotangliApp=Object.freeze({showPage,getPage:()=>activePage});
awardRoutes();
