/* Loaded only by build-online.py. The offline design preview stays unchanged. */
(()=>{
 const app=document.getElementById('native-app');
 if(!app)return;
 function sync(){
  let changed=false;
  for(const indicator of app.querySelectorAll('[data-name="Home Indicator/Dark"]')){
   for(let parent=indicator.parentElement;parent&&parent!==app;parent=parent.parentElement){
    parent.classList.add('online-footer-auto');
    if(parent.classList.contains('native-fixed-bottom'))break;
   }
   indicator.remove();changed=true;
  }
  const view=app.querySelector('.native-view');
  for(const candidate of [view,view?.firstElementChild,app]){
   if(!candidate)continue;
   const bg=getComputedStyle(candidate).backgroundColor;
   if(bg&&bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent'){
    document.documentElement.style.setProperty('--mobile-page-bg',bg);break;
   }
  }
  if(changed)window.dispatchEvent(new Event('resize'));
 }
 new MutationObserver(sync).observe(app,{childList:true,subtree:true});
 window.visualViewport?.addEventListener('resize',()=>window.dispatchEvent(new Event('resize')));
 function resume(){sync();window.dispatchEvent(new Event('resize'));requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));}
 window.addEventListener('pageshow',resume);
 window.addEventListener('focus',resume);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')resume();});
 sync();
})();
