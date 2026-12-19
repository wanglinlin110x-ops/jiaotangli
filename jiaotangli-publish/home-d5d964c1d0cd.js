// 本次交付按要求清除旧体验数据；仅迁移一次，之后正常保存新进度。
window.jtliResetReady=Promise.resolve();
(()=>{const version='2026-12-19-clean-preview-v11',key='jtli-experience-version';try{if(localStorage.getItem(key)===version)return;for(const k of Object.keys(localStorage))if(k.startsWith('jtli-'))localStorage.removeItem(k);localStorage.setItem(key,version);localStorage.setItem('jtli-home-rewards-v1',JSON.stringify({previewGrant:'gacha-preview-20261213-fourth',previewBonus:0,awarded:[],records:[],routeStates:{}}));if(window.indexedDB)window.jtliResetReady=new Promise(resolve=>{const req=indexedDB.open('jtli-latest-photos-v1',1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('photos'))req.result.createObjectStore('photos',{keyPath:'id'});};req.onerror=()=>resolve();req.onsuccess=()=>{const db=req.result;const tx=db.transaction('photos','readwrite');tx.objectStore('photos').clear();tx.oncomplete=tx.onerror=tx.onabort=()=>{db.close();resolve();};};});}catch{}})();
const ROUTES = [
  {
    "name": "收集一罐新年甜",
    "tag": "焦塘里主线",
    "desc": "出发前先咔嚓一张，然后猜猜小羊有多大、找火苗、抽签、打卡——把路上的快乐都塞进糖罐。集齐六把糖，城市入画自动开启！",
    "tasks": [
      {
        "id": "art",
        "name": "城市入画",
        "icon": "art"
      },
      {
        "id": "sheep",
        "name": "大羊",
        "icon": "sheep"
      },
      {
        "id": "candy",
        "name": "糖块",
        "icon": "candy"
      },
      {
        "id": "star",
        "name": "时光星穹",
        "icon": "star"
      },
      {
        "id": "frame",
        "name": "大画框",
        "icon": "frame"
      },
      {
        "id": "indoor",
        "name": "室内三家",
        "icon": "shop"
      }
    ]
  },
  {
    "name": "收集一罐夜色",
    "tag": "夜间光影系列",
    "desc": "沿着光影自由漫游，把喜欢的夜色一站站收好。",
    "tasks": [
      {
        "id": "linked-candy",
        "name": "糖块",
        "icon": "candy"
      },
      {
        "id": "linked-atmosphere",
        "name": "氛围通道",
        "icon": "frame"
      },
      {
        "id": "linked-snow",
        "name": "雪花灯通道",
        "icon": "star"
      },
      {
        "id": "linked-star",
        "name": "时光星穹",
        "icon": "star"
      }
    ]
  },
  {
    "name": "彩蛋路线1",
    "tag": "彩蛋路线",
    "desc": "花瀑、白屋、大堂与爱江山，收藏四份隐藏的小惊喜。",
    "tasks": [
      {
        "id": "egg-flowers",
        "name": "花瀑",
        "icon": "art"
      },
      {
        "id": "egg-whitehouse",
        "name": "香格里拉白屋",
        "icon": "home"
      },
      {
        "id": "egg-lobby",
        "name": "香格里拉大堂",
        "icon": "frame"
      },
      {
        "id": "egg-aijiangshan",
        "name": "爱江山",
        "icon": "shop"
      }
    ]
  },
  {
    "name": "彩蛋路线2",
    "tag": "彩蛋路线2",
    "desc": "花瀑、白屋、大堂与爱江山主店，收集四份彩蛋。",
    "tasks": [
      {
        "id": "egg2-flowers",
        "name": "花瀑",
        "icon": "art"
      },
      {
        "id": "egg2-whitehouse",
        "name": "香格里拉白屋",
        "icon": "home"
      },
      {
        "id": "egg2-lobby",
        "name": "香格里拉大堂",
        "icon": "frame"
      },
      {
        "id": "egg2-aijiangshan",
        "name": "爱江山主店",
        "icon": "shop"
      }
    ]
  },
  {
    "name": "冬日漫游记",
    "tag": "冬日自助系列",
    "desc": "再来一次，遇见新的冬日风景。",
    "tasks": [
      {
        "id": "winter-candy",
        "name": "糖块",
        "icon": "candy"
      },
      {
        "id": "winter-atmosphere",
        "name": "氛围通道",
        "icon": "frame"
      },
      {
        "id": "winter-snow",
        "name": "雪花灯通道",
        "icon": "star"
      },
      {
        "id": "winter-star",
        "name": "时光星穹",
        "icon": "star"
      },
      {
        "id": "winter-indoor",
        "name": "室内三家",
        "icon": "shop"
      }
    ]
  }
];
const CONFIRMED_POINT_COPY = {"art": {"name": "城市入画", "intro": "在首站按示意图拍下自己，把这一刻存进糖罐。集齐全部任务，就能生成专属你的焦塘里入画大片。"}, "sheep": {"name": "这只羊有多大", "intro": "抬头找找那只巨型羊，跟旁边的建筑比比个头。拖动标尺猜一猜，看看你的直觉准不准。"}, "candy": {"name": "新年心愿签", "intro": "走到示意图的装置前，挑一张最顺眼的心愿签。点开看看里面藏着什么祝福，把这份好运装进糖罐。"}, "star": {"name": "火苗躲猫猫", "intro": "小火苗溜进了时光星穹。对照页面上的局部线索，在现场把它揪出来吧！"}, "frame": {"name": "高炉同框计划", "intro": "站到大画框前，让小羊和高炉同框入镜。换几个角度摆个pose，拍下你的专属合影。"}, "indoor": {"name": "冬日搭配师", "intro": "先选一杯喜欢的口味，再给合眼缘的小羊周边打call。最后拍下一张现场照就好啦！"}, "linked-candy": {"name": "糖块幻影", "intro": "拍下此刻的糖块装置，试着捕捉建筑换上新表情的瞬间，收好这一站的光影。"}, "linked-atmosphere": {"name": "追光走廊", "intro": "走进氛围通道，跟着光往前看。挑一处你最爱的明暗，拍下你眼里的焦塘里夜色。"}, "linked-snow": {"name": "不落地的雪", "intro": "有一场雪，停在了灯光里。找到雪花灯，让发光的雪与街景同框。"}, "linked-star": {"name": "星穹留影", "intro": "来到时光星穹，让灯光与装置同框。为这趟夜游，留下一张闪亮的纪念。"}, "egg-flowers": {"name": "花开成瀑", "intro": "找到倾泻而下的花瀑，挑个喜欢的角度，让花瀑入镜。咔嚓一声，收下转角的第一份浪漫。"}, "egg-whitehouse": {"name": "街角大礼物", "intro": "街角藏着一个超大号礼物盒！走近那间白屋子，拍下它，假装拆开一份新年惊喜。"}, "egg-lobby": {"name": "暖冬会客厅", "intro": "钻进香格里拉大堂，找到这处节日角落。让暖灯和装饰同框，拍一张冬日限定会客照。"}, "egg-aijiangshan": {"name": "新年风味站", "intro": "跟着导航找到爱江山店，打卡成功后出示徽章给店员，领取一份专属奖励吧。"}, "egg2-flowers": {"name": "花开成瀑", "intro": "找到倾泻而下的花瀑，挑个喜欢的角度，让花瀑入镜。咔嚓一声，收下转角的第一份浪漫。"}, "egg2-whitehouse": {"name": "街角大礼物", "intro": "街角藏着一个超大号礼物盒！走近那间白屋子，拍下它，假装拆开一份新年惊喜。"}, "egg2-lobby": {"name": "暖冬会客厅", "intro": "钻进香格里拉大堂，找到这处节日角落。让暖灯和装饰同框，拍一张冬日限定会客照。"}, "egg2-aijiangshan": {"name": "新年风味站", "intro": "跟着导航找到爱江山店，打卡成功后出示徽章给店员，领取一份专属奖励吧。"}};
for(const route of ROUTES)for(const task of route.tasks){const copy=CONFIRMED_POINT_COPY[task.id];if(copy)Object.assign(task,copy);}
// Keep internal route IDs stable so existing saved progress and artwork remain valid.
const ACTIVE_ROUTES=[0,1,2,4];
const nextVisibleRoute=(index,step=1)=>ACTIVE_ROUTES[(ACTIVE_ROUTES.indexOf(index)+step+ACTIVE_ROUTES.length)%ACTIVE_ROUTES.length];
const routeOrdinal=index=>ACTIVE_ROUTES.indexOf(index)+1;
ROUTES[2].name='转角有新喜';ROUTES[2].desc='从花瀑到礼物白屋，再溜进酒店大堂感受冬日暖意，最后去爱江山加一味新年风味。四个转角小惊喜，凑齐就是你的新年彩蛋地图。';
ROUTES[3].hidden=true;
// The confirmed document explicitly removes the hotel lobby after the holiday.
if(Date.now()>=new Date('2027-01-04T00:00:00+08:00').getTime())ROUTES[2].tasks=ROUTES[2].tasks.filter(t=>t.id!=='egg-lobby');
ROUTES[4].tasks=['art','sheep','candy','star','frame'].map(id=>({...ROUTES[0].tasks.find(t=>t.id===id),id:'winter-'+id}));
ROUTES[4].desc='出发前先咔嚓一张，然后猜猜小羊有多大、找火苗、抽签、打卡——把路上的快乐都塞进糖罐。集齐五把糖，城市入画自动开启！';
for(const task of ROUTES[4].tasks)CONFIRMED_POINT_COPY[task.id]={...CONFIRMED_POINT_COPY[task.id.slice(7)]};
CONFIRMED_POINT_COPY['winter-art'].intro='拍张喜欢的照片，或上传你拍下的画面。完成主线后，领取一张属于你的新年祝福图。';
const TAB_LABELS = ['新年甜', '夜色', '彩蛋路线1', '彩蛋路线2', '冬日游'];
const COLORS = ['#f7b37b', '#b6a9d0', '#7abf99', '#6bbde3', '#ef9eb1', '#f7b37b'];
const CANDY_ASSETS = ["assets/7bf160d3868668a7a708.svg", "assets/8f7317baed1847fac18a.svg", "assets/85860c771ef97268a080.svg", "assets/6330d97576141116f324.svg", "assets/58f2eb6150794dc3275f.svg", "assets/a692c70fbe5beab687cf.svg"];
const ALL_TASK_IDS = new Set(ROUTES.flatMap(route => route.tasks.map(task => task.id)));
const ROUTE_STORAGE = 'jtli-home-active-route-v1';
// 新交付从空罐开始，不恢复旧版本预置的演示进度。
const PROGRESS_STORAGE = 'jtli-home-completed-tasks-v2';
// 首屏沿用 Figma 的 2/6 演示进度；后续任务页接入时可通过 setCompletedTasks 更新。
const INITIAL_COMPLETED = [];
function readStorage(key, fallback) {
  try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); }
  catch { return fallback; }
}
function persist(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
const storedRoute = readStorage(ROUTE_STORAGE, 0);
let routeIndex = Number.isInteger(storedRoute) && storedRoute >= 0 && storedRoute < ROUTES.length ? storedRoute : 0;
if(routeIndex===3)routeIndex=2;
const storedCompleted = readStorage(PROGRESS_STORAGE, INITIAL_COMPLETED);
let completed = new Set((Array.isArray(storedCompleted) ? storedCompleted : INITIAL_COMPLETED).filter(id => ALL_TASK_IDS.has(id)));
for(const task of ROUTES[2].tasks)if(storedCompleted?.includes(task.id.replace('egg-','egg2-')))completed.add(task.id);
const $ = selector => document.querySelector(selector);
let toastTimer;
function notify(message) {
  const element = $('.toast'); clearTimeout(toastTimer);
  element.textContent = message; element.hidden = false;
  toastTimer = setTimeout(() => { element.hidden = true; }, 2300);
}
function navigate(page, taskId) {
  const detail = { page, routeIndex, routeName: ROUTES[routeIndex].name, taskId: taskId || null };
  // 后续页面可以监听此事件并 preventDefault() 接管导航，无需改动首页布局。
  const event = new CustomEvent('jiaotangli:navigate', { detail, cancelable: true });
  if (!window.dispatchEvent(event)) return;
  const names = {instructions:'活动说明',event:'跨年活动',lights:'亮灯时刻',merch:'小羊周边','route-detail':'路线详情',share:'分享有礼',stamps:'集章',rewards:'奖励',task:ROUTES[routeIndex].tasks.find(t => t.id === taskId)?.name,close:'返回'};
  notify(`${names[page] || '该'}页面稍后添加`);
}
function renderTabs() {
  const tabs = $('.route-tabs');
  tabs.replaceChildren(...TAB_LABELS.map((label, index) => {
    const button = document.createElement('button');
    button.id = `route-tab-${index}`; button.type = 'button'; button.role = 'tab';
    button.textContent = label; button.dataset.routeIndex = index;
    button.setAttribute('aria-controls', 'route-panel');
    button.setAttribute('aria-selected', String(index === routeIndex));
    button.tabIndex = index === routeIndex ? 0 : -1;
    return button;
  }));
}
function renderRoute() {
  const route = ROUTES[routeIndex];
  $('.route-arrow-prev').disabled = routeIndex === 0;
  $('.route-arrow-next').disabled = routeIndex === ROUTES.length - 1;
  const count = route.tasks.filter(task => completed.has(task.id)).length;
  $('#route-series').textContent = `${String(routeIndex + 1).padStart(2, '0')} / ${route.tag}`;
  $('#route-name').textContent = route.name;
  $('#route-count').textContent = count;
  $('#route-total').textContent = `/ ${route.tasks.length}`;
  $('#route-status').textContent = '层糖，已收入罐中';
  $('#route-action').textContent = count === 0 ? '开启我的新年收集' : count === route.tasks.length ? '查看路线纪念' : '继续我的新年收集';
  const track = $('.progress-track');
  track.setAttribute('aria-valuemax', route.tasks.length); track.setAttribute('aria-valuenow', count);
  track.replaceChildren(...route.tasks.map((task, index) => {
    const segment = document.createElement('i');
    segment.style.width = `${100 / route.tasks.length}%`;
    segment.style.background = completed.has(task.id) ? COLORS[index % COLORS.length] : 'transparent';
    segment.setAttribute('aria-hidden', 'true');
    return segment;
  }));
  const grid = $('.checkpoints');
  grid.replaceChildren(...route.tasks.map((task, index) => {
    const done = completed.has(task.id);
    const button = document.createElement('button');
    button.type = 'button'; button.className = `checkpoint${done ? ' completed' : ''}`;
    button.dataset.taskId = task.id; button.dataset.destination = 'task';
    button.setAttribute('aria-label', `${task.name}，${done ? '已收集' : '未收集'}，查看任务`);
    const number = document.createElement('span'); number.className = 'checkpoint-number';
    number.textContent = String(index + 1).padStart(2, '0') + (done ? '·已收集' : '');
    const name = document.createElement('span'); name.className = `checkpoint-name${task.name.length >= 7 ? ' long' : ''}`; name.textContent = task.name;
    const image = document.createElement('img'); image.src = CANDY_ASSETS[index % CANDY_ASSETS.length];
    image.alt = ''; image.width = 106; image.height = 106;
    button.append(number, name, image); return button;
  }));
  for (let index = route.tasks.length; index % 3 !== 0; index++) {
    const filler = document.createElement('div'); filler.className = 'checkpoint-empty'; filler.setAttribute('aria-hidden', 'true'); grid.append(filler);
  }
  const visibleCandies = count ? Math.min(5, Math.ceil(count * 2.5)) : 0;
  document.querySelectorAll('.jar-candy').forEach((image, index) => { image.hidden = index >= visibleCandies; });
  $('.jar').alt = `${route.name}糖罐，已收集 ${count} / ${route.tasks.length} 层糖`;
  document.querySelectorAll('[role=tab]').forEach((tab, index) => {
    tab.setAttribute('aria-selected', String(index === routeIndex)); tab.tabIndex = index === routeIndex ? 0 : -1;
  });
  $('#route-panel').setAttribute('aria-labelledby', `route-tab-${routeIndex}`);
}
function selectRoute(index, focus = false) {
  if (!Number.isInteger(index) || index < 0 || index >= ROUTES.length) return;
  routeIndex = index; persist(ROUTE_STORAGE, index); renderRoute();
  const hero = $('.hero'); hero.classList.remove('route-enter');
  requestAnimationFrame(() => hero.classList.add('route-enter'));
  if (focus) $(`#route-tab-${index}`).focus();
  window.dispatchEvent(new CustomEvent('jiaotangli:routechange', { detail: { index, route: ROUTES[index] } }));
}
function updateCountdown(now = new Date()) {
  const remaining = Math.max(0, Date.parse('2027-01-01T00:00:00+08:00') - now.getTime());
  const minutes = Math.floor(remaining / 60000);
  $('#days').textContent = String(Math.floor(minutes / 1440)).padStart(2, '0');
  $('#hours').textContent = String(Math.floor(minutes % 1440 / 60)).padStart(2, '0');
  $('#minutes').textContent = String(minutes % 60).padStart(2, '0');
  if (!remaining) $('.countdown-label').textContent = '2027，新年已开启';
}
document.addEventListener('click', event => {
  const step = event.target.closest('[data-route-step]');
  if (step) return selectRoute(routeIndex + Number(step.dataset.routeStep));
  const tab = event.target.closest('[data-route-index]');
  if (tab) return selectRoute(Number(tab.dataset.routeIndex));
  const destination = event.target.closest('[data-destination]');
  if (destination) return navigate(destination.dataset.destination, destination.dataset.taskId);
  if (event.target.closest('[data-home]')) window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});
$('.route-tabs').addEventListener('keydown', event => {
  let next = routeIndex;
  if (event.key === 'ArrowRight') next = (routeIndex + 1) % ROUTES.length;
  else if (event.key === 'ArrowLeft') next = (routeIndex + ROUTES.length - 1) % ROUTES.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = ROUTES.length - 1;
  else return;
  event.preventDefault(); selectRoute(next, true);
});
let swipeStart;
$('.hero').addEventListener('pointerdown', event => { if (event.isPrimary) swipeStart = { x:event.clientX, y:event.clientY }; });
$('.hero').addEventListener('pointerup', event => {
  if (!swipeStart) return;
  const dx = event.clientX - swipeStart.x, dy = event.clientY - swipeStart.y; swipeStart = null;
  if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.4) selectRoute((routeIndex + (dx < 0 ? 1 : ROUTES.length - 1)) % ROUTES.length);
});
$('.hero').addEventListener('pointercancel', () => { swipeStart = null; });
window.JiaotangliHome = Object.freeze({
  selectRoute,
  getState: () => ({ routeIndex, completedTaskIds:[...completed] }),
  setCompletedTasks(ids) {
    if (!Array.isArray(ids)) throw new TypeError('任务 ID 必须是数组');
    completed = new Set(ids.filter(id => ALL_TASK_IDS.has(id)));
    persist(PROGRESS_STORAGE, [...completed]); renderRoute();
    window.dispatchEvent(new CustomEvent('jiaotangli:progresschange'));
  }
});
renderTabs(); renderRoute(); updateCountdown(); setInterval(updateCountdown, 1000);
