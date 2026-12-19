/* 集章和奖励使用产品 HTML 的规则，界面依据两个指定 Figma 画板。 */
const PAGE_ASSETS = {
  jar:'assets/5633960482d8e70e977e.webp', medal:'assets/08b0beec59c74fd279c9.webp', artwork:'assets/c5ef652ff6c573d2c543.webp', qr:'assets/76e191b2e23fe8213643.svg', gift:'assets/454cce4d77983912a465.svg',
  art:'assets/7a721dc518718a0a62c0.svg', sheep:'assets/0307be8dff4ce2e8b2c4.svg', candy:'assets/03bbaa78c7ad156d4cf6.svg', star:'assets/98f093205fa2a4141795.svg', frame:'assets/43631d3057c1061bb8f3.svg', shop:'assets/60ed4bfe203b1b13c213.svg', home:'assets/7a721dc518718a0a62c0.svg'
};
const ROUTE_BADGES={0:'assets/022212b45df896b5746e.webp',1:'assets/1fa9c419f195aeff064a.webp',2:'assets/0aa7c6c580d3dfbe2fbf.webp',3:'assets/0aa7c6c580d3dfbe2fbf.webp',4:'assets/04573cc90001a1d74bc4.webp'};
function routeBadgeSource(index){return ROUTE_BADGES[index];}
const ROUTE_QRS=['assets/76e191b2e23fe8213643.svg','assets/8fb0c8cc664cfabdb32f.svg','assets/9be4f4a7c70d90ae0a02.svg','assets/5f56a3994db95e44ba56.svg','assets/cf36803ecd5737ad5b7e.svg'];
const BOOK_COLORS=['#cbdce6','#ded5e7','#d5e0d0','#cbdce6','#f4cfd6'];
const REWARD_COLORS=['#f3f1e9','#cbdce6','#f4d7be','#ded5e7','#d5e0d0'];
const SHARE_CAPTION='收好这张城市入画，分享你在首钢园的新年。\n在首钢园焦塘里，把一路的小发现收藏成了我的城市入画。\n把这幅画分享出去，送出一份新年祝福，也给自己的2027添点好运。愿新的一年，想见的人常见，期待的好事慢慢发生。\n#焦塘里新年开街 #收集一罐新年甜 #首钢园 #我的2027好运开场';
const PRIZES=['新年惊喜礼','小羊纪念礼','谢谢参与','冬日小礼物','谢谢参与','甜蜜纪念礼','谢谢参与','新年好运礼'];
const REWARDS_STORAGE='jtli-home-rewards-v1';
let rewardData=readStorage(REWARDS_STORAGE,{});
if(!rewardData||typeof rewardData!=='object'||Array.isArray(rewardData))rewardData={};
rewardData={previewGrant:rewardData.previewGrant,previewBonus:Number.isInteger(rewardData.previewBonus)&&rewardData.previewBonus>=0?rewardData.previewBonus:0,routeStates:rewardData.routeStates&&typeof rewardData.routeStates==='object'&&!Array.isArray(rewardData.routeStates)?rewardData.routeStates:{},claimed:!!rewardData.claimed,redeemed:!!rewardData.redeemed,awarded:Array.isArray(rewardData.awarded)?rewardData.awarded.filter(n=>Number.isInteger(n)&&n>=0&&n<5):[],records:Array.isArray(rewardData.records)?rewardData.records.filter(r=>r&&PRIZES.includes(r.prize)&&typeof r.time==='string'):[]};
rewardData.routeStates=rewardData.routeStates&&typeof rewardData.routeStates==='object'?rewardData.routeStates:{};if(rewardData.redeemed)rewardData.routeStates[0]='redeemed';
// One-time preview allocation; it never changes route awards or repeats on reload.
if(rewardData.previewGrant!=='gacha-preview-20261213-fourth'){rewardData.previewBonus+=2;rewardData.previewGrant='gacha-preview-20261213-fourth';persist(REWARDS_STORAGE,rewardData);}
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
function awardRoutes(){rewardData.awarded=rewardData.awarded.filter(i=>[0,2].includes(i));for(const i of (Date.now()>=new Date('2027-01-04T00:00:00+08:00').getTime()?[0]:[0,2]))if(routeIsComplete(i)&&!rewardData.awarded.includes(i))rewardData.awarded.push(i);persist(REWARDS_STORAGE,rewardData);}
function lotteryAvailable(){awardRoutes();return Math.max(0,rewardData.awarded.length+rewardData.previewBonus-rewardData.records.length);}
function brandMarkup(){return '<div class="page-brand"><div class="brand-ribbon" aria-hidden="true"></div><img class="brand-logo" src="assets/7945f586904a3bdc7d0a.webp" width="243" height="52" alt="焦塘里 CARAMEL POOL"></div>';}
function miniJar(){return `<img class="route-mini-jar" src="${PAGE_ASSETS.jar}" width="96" height="116" alt="路线糖罐">`;}
function iconFor(task){return window.JiaotangliUI?.badgeSource?.(task.id)||NIGHT_TASKS.find(t=>t.id===task.id)?.candyAsset||PAGE_ASSETS[task.icon]||PAGE_ASSETS.art;}
function sharePrompt(){return `<section class="share-prompt"><small class="share-tag">✦ 重点推荐 · 新年好运仪式</small><h3>把这份甜分享出去，<br>给2027添点好运。</h3><p>送出一份祝福，也给自己的新年一个好开头。</p><div class="share-copy-head"><span>分享作品，开启2027年好运</span><button data-app-action="copy-caption">复制</button></div><p>${esc(SHARE_CAPTION)}</p><button class="text-link" data-destination="share">查看分享方式与奖励 ↗</button></section>`;}
function renderStamps(){
  const done=doneIds(),total=ROUTES.reduce((sum,r)=>sum+r.tasks.length,0),completedRoutes=ROUTES.filter((_,i)=>routeIsComplete(i)).length;
  $('#stamps-page').innerHTML=brandMarkup()+`<div class="page-body"><h1 class="page-title">把一路的甜，<br>贴进我的手账。♡</h1><p class="page-intro">每一站一枚贴纸，每一条路一页纪念。</p><div class="journal-totals"><span>已收藏 ${done.size} / ${total} 枚点位章</span><span>路线纪念 ${completedRoutes} / 5</span></div><div class="page-heading"><h2>我的路线分册</h2><small>点开一页，看看这一路的收藏 ↘</small></div>${ROUTES.map((route,index)=>{
    const collected=routeDoneCount(index),complete=routeIsComplete(index);
    return `<details class="journal-book" data-book-index="${index}" ${openBooks.has(index)?'open':''} style="--book-color:${BOOK_COLORS[index]}"><summary>${miniJar()}<div class="book-heading"><small>${esc(route.tag)}</small><h3>${esc(route.name)}</h3><p>点位章 ${collected} / ${route.tasks.length} · 路线章 ${complete?'已点亮':'待解锁'}</p></div><span class="book-chevron" aria-hidden="true"></span></summary><div class="journal-body"><div class="journal-caption"><span>这一页的小小发现</span><span>${collected} 枚已收藏</span></div><div class="journal-grid">${route.tasks.map(task=>{
      const unlocked=done.has(task.id);
      return `<button class="stamp-tile${unlocked?' collected':''}${task.name.length>5?' long':''}" ${unlocked?`data-app-action="view-badge" data-id="${esc(task.id)}"`:`data-destination="task" data-task-id="${esc(task.id)}"`}><img src="${iconFor(task)}" width="64" height="64" alt=""><strong>${esc(task.name)}</strong><small>${unlocked?'已收藏 · 查看':'待发现 · 去打卡'}</small><span>/ 2027</span></button>`;
    }).join('')}</div><div class="route-keepsake${complete?' lit':''}"><img class="route-medal" src="${routeBadgeSource(typeof index!=='undefined'?index:state.index)}" width="100" height="112" alt="路线数字徽章${complete?'已点亮':'待解锁'}"><div class="keepsake-copy"><small>这一程的纪念</small><h3>路线数字徽章</h3><p>${complete?'整罐甜已收齐，路线章已点亮。':'集齐本页所有点位章，即可点亮。'}</p><button class="text-link" ${complete?`data-app-action="route-badge" data-index="${index}"`:`data-app-action="continue-route" data-index="${index}"`}>${complete?'查看路线章 ↗':'继续这一程 ↗'}</button></div></div><div class="journal-foot"><span>工业的硬，生活的甜。</span><span>把喜欢的，慢慢收好</span></div></div></details>`;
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
function openDialog(type,extra={}){if(extra.id?.startsWith('egg2-'))extra={...extra,id:extra.id.replace('egg2-','egg-')};
  if(type==='lottery'&&window.JiaotangliUI){closeDialog();window.JiaotangliUI.go('lottery');return;}
  if(type==='artwork'&&window.JiaotangliUI){if(!routeIsComplete(0)&&!routeIsComplete(4))return;closeDialog();window.JiaotangliUI.go('artwork');return;}
  if(type==='coupon'&&((extra.index??0)!==0||!routeIsComplete(0))&&!extra.preview)return;
  if(!dialog.open)dialogTrigger=document.activeElement;
  dialogState={type,...extra};renderDialog();if(!dialog.open)dialog.showModal();
}
function closeDialog(){dialog.querySelectorAll('video').forEach(v=>v.pause());if(dialog.open)dialog.close();dialogState=null;}
function dialogButton(text,action,secondary=false,attrs=''){return `<button class="dialog-button${secondary?' secondary':''}" data-app-action="${action}" ${attrs}>${text}</button>`;}
function renderStaticRewardDialog(state){
 const complete=state.type==='route-badge',index=Number.isInteger(state.index)&&state.index>=0&&state.index<5?state.index:0,route=ROUTES[index],available=lotteryAvailable(),names=['这一罐新年甜','今晚的光影','转角的新喜','转角的新喜','冬日漫游'];
 dialog.querySelectorAll('video').forEach(v=>v.pause());dialog.classList.remove('dialog-result','is-drawing');dialog.dataset.dialogType=state.type;dialog.dataset.routeTheme=index===1?'night':'';dialog.style.setProperty('--result-scale',String(document.querySelector('#phone-stage').clientWidth/750));dialog.style.setProperty('--result-theme',['#b6a9d0','#6bbde3','#7abf99','#f7b37b','#ef9eb1'][index]);
 const primary=(label,action,secondary=false)=>'<button class="reward-static-button'+(secondary?' reward-static-secondary':'')+'" data-app-action="'+action+'">'+label+'</button>';
 const bubble='';
 const media='<div class="reward-static-media">'+(complete?'<span class="reward-static-badge-art" role="img" aria-label="'+esc(route.name)+'路线数字徽章">'+window.JiaotangliUI.routeBadgeMarkup(index)+'</span>':'<img src="assets/f1ef2f0616932e291496.webp" alt="新年糖块">')+'</div>';
 const intro=complete?media+'<h3>全部'+route.tasks.length+'个点位已完成</h3>':media+'<div class="reward-static-copy"><h2>再收一罐甜，多一次惊喜</h2><p>还有路线未完成，完成后可以获得更多抽奖次数，加大中奖几率</p></div>';
 const count=complete&&[1,4].includes(index)?'<div class="reward-static-count"><p>'+(index===4?'你的新年祝福图已解锁':'今晚的光影，都收进这一罐里了。')+'</p></div>':'<div class="reward-static-count"><p>当前可用 <b>'+available+'</b> 次抽奖机会</p>'+'</div>';
 const actions=complete?(index===4?primary('查看我的新年祝福图','view-artwork')+primary('查看路线海报','deferred-route-poster',true):index===1?primary('查看路线海报','deferred-route-poster'):primary('去抽奖','open-lottery')+primary(index===0?'查看我的城市入画':'查看路线海报',index===0?'view-artwork':'deferred-route-poster',true)):primary('去完成路线','go-home')+primary('先去抽奖','show-lottery',true);
 dialog.querySelector('.dialog-content').innerHTML='<div class="reward-static-main'+(complete?' is-complete':'')+'">'+bubble+'<section class="reward-static-card" tabindex="-1" autofocus><div class="reward-static-intro">'+intro+'</div>'+count+'<div class="reward-static-actions">'+actions+'</div></section></div><button class="dialog-close" data-app-action="close-dialog" aria-label="关闭"><img src="assets/b9617ee74531c388c64f.svg" alt=""></button>';dialog.scrollTop=0;
 if(complete&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const badge=dialog.querySelector('.reward-static-badge-art');Promise.all([...badge.querySelectorAll('img')].map(im=>im.decode().catch(()=>{}))).then(()=>{if(badge.isConnected&&dialog.open)badge.animate([0,-10,10,-10,10,0].map(angle=>({transform:'rotate('+angle+'deg)'})),{duration:900,iterations:1,easing:'ease-in-out'});});}
}

function renderStaticCouponDialog(state){
 const index=state.index??0,route=ROUTES[index];
 dialog.querySelectorAll('video').forEach(v=>v.pause());dialog.classList.remove('dialog-result','is-drawing');dialog.dataset.dialogType='coupon';dialog.dataset.routeTheme=index===1?'night':'';dialog.style.setProperty('--result-scale',String(document.querySelector('#phone-stage').clientWidth/750));
 dialog.querySelector('.dialog-content').innerHTML='<div class="reward-static-main"><section class="reward-static-card coupon-static-card" tabindex="-1" autofocus><div class="coupon-static-code"><span>路线演示码 0'+(index+1)+'</span><div class="coupon-static-qr"><img class="dialog-qr" src="'+ROUTE_QRS[index]+'" alt="'+esc(route.name)+'核销码示意"></div><span class="dialog-code supp-sr-only">JTLI-DEMO-R0'+(index+1)+'-2027</span></div><div class="coupon-static-route"><h2>'+esc(route.name)+'</h2><p>领取时间：1月1—3日 10:00—22:00</p></div><div class="coupon-static-status"><p>已领取 · 待现场核销</p>'+(state.preview?'':'<button class="coupon-demo-redeem" data-app-action="redeem-route">演示核销完成</button>')+'</div><button class="reward-static-button reward-static-secondary" data-app-action="close-dialog">返回奖励</button><p class="supp-sr-only">请向现场工作人员出示此页面。核销码为原型示意，不代表真实领取凭证。</p></section></div><button class="dialog-close" data-app-action="close-dialog" aria-label="关闭"><img src="assets/b9617ee74531c388c64f.svg" alt=""></button>';dialog.scrollTop=0;
}

function renderPosterOrEntryDialog(state){
 const poster=state.type==='poster',index=state.index??0,route=ROUTES[index],switching=!poster&&Number.isInteger(state.from)&&state.from!==index&&!routeIsComplete(state.from);
 dialog.querySelectorAll('video').forEach(v=>v.pause());dialog.classList.remove('dialog-result','is-drawing');dialog.dataset.dialogType=state.type;dialog.style.setProperty('--result-scale',String(document.querySelector('#phone-stage').clientWidth/750));
 const button=(label,action,secondary=false)=>'<button class="reward-static-button'+(secondary?' reward-static-secondary':'')+'" data-app-action="'+action+'">'+label+'</button>';
 const content=poster?'<div class="reward-static-copy"><h2>'+(state.routeIndex!==undefined?'路线纪念海报':'打卡纪念海报')+'</h2><p>'+(state.routeIndex!==undefined?'这一路的小发现，都收好哦':'焦塘里 · 2027新年漫游')+'</p></div><img class="dialog-image poster-static-image" src="'+esc(state.image)+'" alt="打卡海报"><div class="reward-static-actions">'+button('保存海报','save-poster')+'</div>'+(state.routeIndex===undefined?'<button class="badge-poster-link" data-destination="share">如何分享到小红书 &gt;</button>':''):'<div class="reward-static-intro"><div class="reward-static-media"><img src="assets/f1ef2f0616932e291496.webp" alt="新年糖块"></div><div class="reward-static-copy"><h2>'+(switching?'切换至':'开启')+esc(route.name)+'？</h2><p>'+(switching?'当前路线进度会保留，确认后进入对应点位':'确认后进入对应点位，开始这一站的任务')+'</p></div></div><div class="reward-static-count"><p>已收集 '+routeDoneCount(index)+'/'+route.tasks.length+' 块糖</p></div><div class="reward-static-actions">'+button(state.nextStation?'确认前往':switching?'确认切换':'确认开启','confirm-route-entry')+button('暂不出发','close-dialog',true)+'</div>';
 dialog.querySelector('.dialog-content').innerHTML='<div class="reward-static-main"><section class="reward-static-card '+(poster?'poster-static-card':'entry-static-card')+'" tabindex="-1" autofocus>'+content+'</section></div><button class="dialog-close" data-app-action="close-dialog" aria-label="关闭"><img src="assets/b9617ee74531c388c64f.svg" alt=""></button>';dialog.scrollTop=0;
}

function birthdayGiftCard(){return '<section class="birthday-gift-card birthday-badge-gift" aria-label="爱江山生日礼"><div><small>爱江山 · 生日礼</small><p>凭数字徽章可进店领取生日礼</p></div></section>';}
function renderPointBadgeDialog(state){
 const ri=ROUTES.findIndex(r=>r.tasks.some(t=>t.id===state.id)),task=ROUTES[ri].tasks.find(t=>t.id===state.id);
 dialog.querySelectorAll('video').forEach(v=>v.pause());dialog.classList.remove('dialog-result','is-drawing');dialog.dataset.dialogType='badge';dialog.style.setProperty('--result-scale',String(document.querySelector('#phone-stage').clientWidth/750));
 dialog.querySelector('.dialog-content').innerHTML='<div class="reward-static-main"><section class="reward-static-card point-badge-card" tabindex="-1" autofocus><div class="point-badge-intro"><div class="point-badge-art"><img src="'+window.JiaotangliUI.badgeSource(state.id)+'" alt="'+esc(task.name)+'徽章"></div></div><div class="reward-static-copy"><h2>'+esc(task.name)+' · 数字徽章</h2><p>当前收集 '+routeDoneCount(ri)+'/'+ROUTES[ri].tasks.length+' 块糖</p>'+(['sheep','winter-sheep'].includes(state.id)?'<p>大羊的正确尺寸：17米</p>':'')+'</div>'+(['egg-aijiangshan','egg2-aijiangshan'].includes(state.id)?birthdayGiftCard():'')+'<button class="badge-poster-link" data-destination="poster" data-task-id="'+state.id+'">查看打卡海报</button><button class="reward-static-button" data-app-action="next-station" data-index="'+ri+'">下一站</button></section></div><button class="dialog-close" data-app-action="close-dialog" aria-label="关闭"><img src="assets/b9617ee74531c388c64f.svg" alt=""></button>';dialog.scrollTop=0;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const badge=dialog.querySelector('.point-badge-art img');badge.decode().then(()=>{if(badge.isConnected&&dialog.open)badge.animate([{transform:'perspective(700px) rotateY(0deg)'},{transform:'perspective(700px) rotateY(360deg)'}],{duration:1100,easing:'cubic-bezier(.4,0,.2,1)',iterations:1});}).catch(()=>{});}
}

function renderLotteryResultDialog(state){
 dialog.classList.remove('dialog-result','is-drawing');dialog.dataset.dialogType='lottery-result';dialog.dataset.routeTheme='';dialog.style.setProperty('--result-scale',String(document.querySelector('#phone-stage').clientWidth/750));
 const thanks=state.prize==='谢谢参与';
 dialog.querySelector('.dialog-content').innerHTML='<div class="reward-static-main"><section class="reward-static-card lottery-result-card" tabindex="-1" autofocus><div class="lottery-result-art" aria-hidden="true"></div><div class="reward-static-copy"><h2>'+esc(thanks?'这一次，也收下好心情':state.prize)+'</h2><p>'+(thanks?'谢谢参与，继续收集路线，迎接下一次惊喜。':'恭喜！请收下这一份新年惊喜！')+'</p></div><div class="reward-static-count"><p>剩余 <b>'+lotteryAvailable()+'</b> 次抽奖机会</p></div><button class="reward-static-button" data-app-action="show-lottery">收下这份心情</button></section></div><button class="dialog-close" data-app-action="close-dialog" aria-label="关闭"><img src="assets/b9617ee74531c388c64f.svg" alt=""></button>';dialog.scrollTop=0;
}

function renderRouteNoticeDialog(state){
 const notices={'first-station':{title:'先从城市入画开始',copy:'城市入画是首站，请先完成城市入画，再自由探索其他点位。',button:'前往首站',action:'confirm-first-station'},'last-station':{title:'这是最后一站',copy:'此站为最后一个点位，请先完成其他点位',button:'我知道了',action:'close-dialog'},'night-closed':{title:'夜间路线即将开启',copy:'每日16:45开启，先看看今晚去哪儿。',button:'查看夜间路线',action:'preview-night-route'}},notice=notices[state.kind];
 dialog.classList.remove('dialog-result','is-drawing');dialog.dataset.dialogType='route-notice';dialog.dataset.noticeKind=state.kind;dialog.dataset.routeTheme='';dialog.style.setProperty('--result-scale',String(document.querySelector('#phone-stage').clientWidth/750));
 dialog.querySelector('.dialog-content').innerHTML='<div class="reward-static-main"><section class="reward-static-card route-notice-card" tabindex="-1" autofocus><div class="reward-static-copy"><h2>'+notice.title+'</h2><p>'+notice.copy+'</p></div><button class="reward-static-button" data-app-action="'+notice.action+'">'+notice.button+'</button>'+(state.kind==='first-station'?'<button class="reward-static-button reward-static-secondary" data-app-action="close-dialog">暂不出发</button>':'')+'</section></div><button class="dialog-close" data-app-action="close-dialog" aria-label="关闭"><img src="assets/b9617ee74531c388c64f.svg" alt=""></button>';dialog.scrollTop=0;
}

function renderDialog(){
  if(!dialogState)return;
  const state=dialogState;const staticReward=['lottery-guide','route-badge','coupon','poster','route-entry','badge','lottery-result','route-notice'].includes(state.type);dialog.classList.toggle('dialog-static-reward',staticReward);if(staticReward){if(state.type==='route-notice'){renderRouteNoticeDialog(state);return;}if(state.type==='lottery-result'){renderLotteryResultDialog(state);return;}if(state.type==='badge'){renderPointBadgeDialog(state);return;}if(['poster','route-entry'].includes(state.type)){renderPosterOrEntryDialog(state);return;}if(state.type==='coupon')renderStaticCouponDialog(state);else renderStaticRewardDialog(state);return;}dialog.dataset.routeTheme=(state.index===1||ROUTES[1].tasks.some(t=>t.id===state.id))?'night':'';let html='<button class="dialog-close" data-app-action="close-dialog" aria-label="关闭">×</button>';
  if(state.type==='route-coming-soon'){
    html+='<h2>温馨提示</h2><p>内容暂未开放，敬请期待</p>'+dialogButton('我知道了','close-dialog');
  }else if(state.type==='route-entry'){
    const r=ROUTES[state.index],switching=Number.isInteger(state.from)&&state.from!==state.index&&!routeIsComplete(state.from);html+=`<span class="standard-eyebrow">${switching?'一段新的发现':'开启一罐甜'}</span><h2>${switching?'切换一罐新发现？':'开启这条路线？'}</h2><h3>${esc(r.name)}</h3><p>已收集 ${routeDoneCount(state.index)} / ${r.tasks.length} 层糖</p><p>${switching?'当前路线的打卡、糖罐和徽章进度都会保留，之后可随时继续。':'确认后进入对应点位，开始这一站的任务。'}</p>${dialogButton(switching?'确认切换':'确认开启','confirm-route-entry')}${dialogButton('暂不出发','close-dialog',true)}`;
  }else if(state.type==='next-recommendation'){
    const task=ROUTES[state.index].tasks.find(t=>t.id===state.id);html+=`<span class="standard-eyebrow">下一份小发现</span><h2>下一站，去这里</h2><img class="modal-icon" src="${iconFor(task)}" alt=""><h3>${esc(task.name)}</h3><p>${esc(task.desc||'顺着这条路线，收好下一站的相遇。')}</p><p class="small-note">按本路线顺序推荐，已完成的点位会自动跳过。</p>${dialogButton('确认 · 前往'+task.name,'confirm-next-station')}${dialogButton('暂不出发','close-dialog',true)}`;
  }else if(state.type==='badge'){
    const ri=ROUTES.findIndex(route=>route.tasks.some(task=>task.id===state.id)),route=ROUTES[ri],task=route.tasks.find(task=>task.id===state.id),ci=route.tasks.indexOf(task);
    html+=`<img class="modal-icon" src="${iconFor(task)}" alt=""><h2>打卡完成</h2><h3>${esc(task.name)} · 数字徽章</h3><p>一层${ri>0?['浅紫色','天空蓝','薄荷绿','杏橘色','甜粉色'][ri]:['杏橘色','甜粉色','薄荷绿','浅紫色','天空蓝','甜粉色'][ci]}的糖块，已经铺进这条路线的糖罐。<br>当前收集 ${routeDoneCount(ri)} / ${route.tasks.length} 层糖。</p>${task.id==='sheep'?'<p>大羊的正确尺寸：17米</p>':''}<button class="text-link" data-destination="poster" data-task-id="${task.id}">查看打卡海报</button>${dialogButton('下一站 →','next-station',true,`data-index="${ri}"`)}`;
  }else if(state.type==='route-badge'){
    const route=ROUTES[state.index];html+=`<h2>这罐甜，收齐了！</h2><img class="modal-icon" src="${routeBadgeSource(typeof index!=='undefined'?index:state.index)}" alt="路线数字徽章已点亮"><h3>${esc(route.name)}</h3><p>本路线全部${route.tasks.length}个点位已完成。</p><h3>+1 次抽奖机会</h3><p>本路线已为你获得 1 次机会<br>当前剩余 ${lotteryAvailable()} 次，重复查看不重复增加</p>${dialogButton('去抽奖 ↗','open-lottery')}${state.index===0?dialogButton('查看我的城市入画','view-artwork'):dialogButton('查看路线海报','deferred-route-poster',true)}${dialogButton('返回首页','go-home',true)}`;
  }else if(state.type==='coupon'){
    const index=state.index??0,route=ROUTES[index];html+=`<span class="standard-eyebrow">路线奖励 · ${index+1}/5</span><h2>出示核销码</h2><h3>${esc(route.name)}</h3><p>领取时间：1月1—3日 10:00—22:00</p><span class="standard-status">待现场核销</span><div class="coupon-code-panel"><img class="dialog-qr" src="${ROUTE_QRS[index]}" alt="${esc(route.name)}核销码示意"><p class="dialog-code">JTLI-DEMO-R0${index+1}-2027</p></div><p>请向现场工作人员出示此页面，核验后领取对应路线奖励。</p><p class="small-note">核销码为原型示意，不代表真实领取凭证。具体兑换时间、地点和奖品以活动公告为准。</p>${state.preview?'':dialogButton('演示核销完成','redeem-route')}${dialogButton('返回奖励','close-dialog',true)}`;
  }else if(state.type==='redeemed'){
    const index=state.index??0;html+=`<h2>已核销</h2><h3>${esc(ROUTES[index].name)}</h3><p>此路线的领取状态已保存，无法重复使用核销码。</p><p class="small-note">这是本地原型的核销演示。</p>${dialogButton('返回奖励','close-dialog')}`;
  }else if(state.type==='poster'){html+=`<h2>${state.routeIndex!==undefined?'路线纪念海报':'打卡纪念海报'}</h2><img class="dialog-image" src="${esc(state.image)}" alt="打卡海报">${dialogButton('保存海报','save-poster',true)}`;
  }else if(state.type==='lottery-guide'){
    html+=`<h2>再收一罐甜，多一次惊喜</h2><p>还有路线未完成，完成后可以获得更多抽奖次数，加大中奖几率</p><h3>当前可用 ${lotteryAvailable()} 次抽奖机会</h3>${dialogButton('去完成路线','go-home')}${dialogButton('先去抽奖','show-lottery',true)}`;
  }else if(state.type==='lottery'){
    const positions=[1,2,3,6,9,8,7,4];html+=`<h2>给新年，一点小惊喜。</h2><p>收齐新年甜或转角新喜，多一次期待。</p><h3>我的剩余抽奖次数 ${lotteryAvailable()} 次</h3><h3>把好运，也收进这一罐</h3><div class="lottery-grid">${PRIZES.map((prize,i)=>`<div class="lottery-prize" style="grid-area:${Math.floor((positions[i]-1)/3)+1}/${(positions[i]-1)%3+1}"><strong>${prize}</strong>${prize==='谢谢参与'?'':'<small>奖品示意</small>'}</div>`).join('')}<button class="lottery-prize lottery-trigger" data-app-action="draw-lottery" ${drawBusy||lotteryAvailable()===0?'disabled':''}>${drawBusy?'好运转动中':'抽一次'}<small>消耗 1 次机会</small></button></div><h3>怎样获得更多机会？</h3><p>完成新年甜主线或转角有新喜，可获得抽奖机会。冬日漫游记不参与外部抽奖。重复查看徽章不会重复增加次数。</p>${dialogButton('去完成路线 ↗','go-home',true)}<p class="small-note">次数及奖品为原型演示规则，以最终活动公告为准。</p><h3>我的抽奖记录</h3>${rewardData.records.length?rewardData.records.slice().reverse().map(record=>`<div class="lottery-record"><span>${record.prize}</span><small>${new Date(record.time).toLocaleDateString('zh-CN',{timeZone:'Asia/Shanghai'})}</small></div>`).join(''):'<p>还没有抽奖记录，等一份新年小惊喜。</p>'}`;
  }else if(state.type==='lottery-result'){
    html+=`<h2>${state.prize==='谢谢参与'?'这一次，也收下好心情':state.prize}</h2><p>${state.prize==='谢谢参与'?'谢谢参与，继续收集路线，迎接下一次惊喜。':'恭喜收下一份新年惊喜！'}</p><p class="small-note">抽奖结果为本地原型演示，不发放真实奖品。</p><p>剩余抽奖次数：${lotteryAvailable()} 次</p>${dialogButton('收下这份心情','show-lottery')}`;
  }
  const resultRoute=state.index??ROUTES.findIndex(r=>r.tasks.some(t=>t.id===state.id));dialog.style.setProperty('--result-theme',['#b6a9d0','#6bbde3','#7abf99','#f7b37b','#ef9eb1'][Math.max(0,resultRoute)]);
  dialog.dataset.dialogType=state.type;dialog.classList.toggle('is-drawing',drawBusy&&state.type==='lottery');const content=$('.dialog-content');content.innerHTML=html;
  const result=['badge','route-badge','redeemed'].includes(state.type);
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
function openLottery(){closeDialog();openDialog('lottery-guide');}
async function drawLottery(){
  if(drawBusy||lotteryAvailable()===0||(dialog.open&&dialogState?.type==='lottery-result'))return;
  drawBusy=true;
  const prize=PRIZES[Math.floor(Math.random()*PRIZES.length)];rewardData.records.push({prize,time:new Date().toISOString()});persist(REWARDS_STORAGE,rewardData);
  let show=true;try{show=await window.JiaotangliUI?.animateLotteryDraw?.();}finally{drawBusy=false;window.dispatchEvent(new Event('jiaotangli:rewardchange'));}
  if(show===false)return;openDialog('lottery-result',{prize});if(!matchMedia('(prefers-reduced-motion: reduce)').matches)dialog.querySelector('.dialog-content').animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],{duration:200,easing:'ease-out'});
}
async function saveArtwork(){if(!routeIsComplete(0)&&!routeIsComplete(4))return;try{const image=new Image();image.src=await window.JiaotangliUI.artworkSource();await image.decode();const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;canvas.getContext('2d').drawImage(image,0,0);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('image');const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='焦塘里-城市入画.png';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}catch{notify('图片暂时无法保存，请长按作品图片保存');}}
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
  else if(action==='confirm-first-station')window.JiaotangliUI.confirmFirstStation();
  else if(action==='preview-night-route')window.JiaotangliUI.previewNightRoute();
  else if(action==='view-badge')openDialog('badge',{id:control.dataset.id});
  else if(action==='route-badge')openDialog('route-badge',{index});
  else if(action==='continue-route'){JiaotangliHome.selectRoute(index);navigate('route-detail');}
  else if(action==='next-station'){window.JiaotangliUI.showNextStation(index);}else if(action==='confirm-route-entry'){window.JiaotangliUI.confirmRouteEntry();}else if(action==='confirm-next-station'){const id=dialogState?.id;closeDialog();window.JiaotangliUI.openTask(id);}
  else if(action==='reward-preview'||action==='reward-actual'){const top=$('#page-scroll').scrollTop;previewRewards=action==='reward-preview';renderRewards();$('#page-scroll').scrollTop=top;}
  else if(action==='route-coupon')routeCoupon();
  else if(action==='redeem-route'){const i=dialogState?.index??0;if(dialogState?.type!=='coupon'||dialogState.preview||!routeIsComplete(i))return;rewardData.routeStates[i]='redeemed';persist(REWARDS_STORAGE,rewardData);window.dispatchEvent(new Event('jiaotangli:rewardchange'));openDialog('redeemed',{index:i});}
  else if(action==='view-artwork'){if(routeIsComplete(0)||routeIsComplete(4))openDialog('artwork');}
  else if(action==='save-poster'){if(!dialogState?.image)return;const link=document.createElement('a');link.href=dialogState.image;link.download='焦塘里-打卡海报.png';link.click();}
  else if(action==='save-artwork'){saveArtwork();}
  else if(action==='copy-caption')copyCaption();
  else if(action==='open-lottery')openLottery();
  else if(action==='show-lottery')openDialog('lottery');
  else if(action==='draw-lottery')drawLottery();
  else if(action==='go-home'){closeDialog();showPage('home',true);}
  else if(action==='deferred-route-poster'){const ri=dialogState?.index??0;closeDialog();window.JiaotangliUI.showRoutePoster(ri);}
},true);
dialog.addEventListener('close',()=>{if(dialog.open)return;dialogState=null;if(dialogTrigger?.isConnected)dialogTrigger.focus({preventScroll:true});});
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog();});
window.JiaotangliApp=Object.freeze({showPage,getPage:()=>activePage});
awardRoutes();
