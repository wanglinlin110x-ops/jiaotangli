const NIGHT_TASKS = [
  {
    "id": "linked-candy",
    "name": "糖块",
    "icon": "candy",
    "subtitle": "拍下这一颗新发现",
    "intro": "在糖块前停一停，让糖果的形状与街区风景一起入镜，收好这一站的甜。",
    "desc": "到达该点位后，拍摄并上传一张现场照片，确认后提交即可完成打卡。",
    "photo": "assets/f078634a6ba4c1a0387b.webp",
    "caption": "记录糖块屏幕的画面与周边建筑",
    "candyAsset": "assets/28835a684f8d9b708077.svg"
  },
  {
    "id": "linked-atmosphere",
    "name": "氛围通道",
    "icon": "frame",
    "subtitle": "沿着通道，拍一份好心情",
    "intro": "沿氛围通道慢慢走，把沿途的布置、空间和此刻的心情，一起留在画面里。",
    "desc": "到达该点位后，拍摄并上传一张现场照片，确认后提交即可完成打卡。",
    "photo": "assets/81a107964970d6ffeac4.webp",
    "caption": "将通道上方的灯饰与空间一同入镜",
    "candyAsset": "assets/3079070e8b50050d096c.svg"
  },
  {
    "id": "linked-snow",
    "name": "雪花灯通道",
    "icon": "star",
    "subtitle": "留住雪花灯下的相遇",
    "intro": "走进雪花灯通道，寻找喜欢的构图，拍下灯饰和身边的人，收藏一份冬日记忆。",
    "desc": "到达该点位后，拍摄并上传一张现场照片，确认后提交即可完成打卡。",
    "photo": "assets/7c17ad39803d460a0597.webp",
    "caption": "记录雪花灯与通道的光影",
    "candyAsset": "assets/9ee779934cc8b75d4fa5.svg"
  },
  {
    "id": "linked-star",
    "name": "时光星穹",
    "icon": "star",
    "subtitle": "在星穹下，定格这一刻",
    "intro": "用镜头留住时光星穹的结构与光影，让这一程的新发现，有一张值得回看的照片。",
    "desc": "到达该点位后，拍摄并上传一张现场照片，确认后提交即可完成打卡。",
    "photo": "assets/262c929d1f6d4d2139f1.webp",
    "caption": "拍下星穹的灯光瀑布与雪花装置",
    "candyAsset": "assets/9e689b2a8eca5984994f.svg"
  }
];
Object.assign(UI_ASSETS,{"night-linked-candy.png": "assets/f078634a6ba4c1a0387b.webp", "night-linked-atmosphere.png": "assets/81a107964970d6ffeac4.webp", "night-linked-snow.png": "assets/7c17ad39803d460a0597.webp", "night-linked-star.png": "assets/262c929d1f6d4d2139f1.webp"});

const NIGHT_TITLE_UI={
'linked-candy':{subtitle:'拍下这一颗新发现🍬',titleLine:'night-title-candy.svg'},
'linked-atmosphere':{subtitle:'沿着通道，拍一份好心情❤️',titleLine:'night-title-atmosphere.svg'},
'linked-snow':{subtitle:'留住雪花灯下的相遇❄️',titleLine:'night-title-snow.svg'},
'linked-star':{subtitle:'在星穹下🌟，定格这一刻',titleLine:'night-title-star.svg'}
};
NIGHT_TASKS.forEach(t=>Object.assign(t,NIGHT_TITLE_UI[t.id]));
Object.assign(UI_ASSETS,{'night-title-candy.svg':'assets/17106b03cb3dac725670.svg','night-title-atmosphere.svg':'assets/9b5f412a56226ad52506.svg','night-title-snow.svg':'assets/2a6324d83285547171de.svg','night-title-star.svg':'assets/8207ee66727832a35cb7.svg'});

for(const task of NIGHT_TASKS){const copy=CONFIRMED_POINT_COPY[task.id];if(copy)Object.assign(task,copy,{subtitle:copy.name,desc:copy.intro});}
