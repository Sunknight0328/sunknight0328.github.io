(() => {
const id=x=>document.getElementById(x);
const texts=Array.from(document.querySelectorAll('[data-zh]'),n=>[n,n.textContent,n.dataset.zh]);
let cn=new URLSearchParams(location.search).get('lang')==='zh';
let active='all', returnTo=null;
const l=pair=>pair[cn?1:0];
const icon='<svg class="ic" aria-hidden="true"><use href="#north"/></svg>';
const filters=[['all','All','全部'],['robot','Robotics','机器人'],['vision','Vision','视觉'],['ml','ML','机器学习'],['eng','Engineering','工程']];
const lookup=key=>PROJECTS.find(p=>p.id===key);
const href=p=>'https://github.com/Sunknight0328/'+p.repo+(p.anchor?'#'+p.anchor:'');
const renderList=()=>{
 id('filters').innerHTML=filters.map(f=>`<button data-filter="${f[0]}" aria-pressed="${active===f[0]}">${f[cn?2:1]}</button>`).join('');
 id('list').innerHTML=PROJECTS.map((p,i)=>active!=='all'&&active!==p.group?'':`
 <button class="row" data-open="${p.id}"><span class="row-title"><small>${String(i+1).padStart(2,'0')}</small>${l(p.title)}</span><span>${l(p.intro)}</span>${icon}</button>`).join('');
};
const render=()=>{
 document.documentElement.lang=cn?'zh-CN':'en';
 document.title=cn?'雷书阳 · 机器人与计算机视觉':'Shuyang Lei · Robotics & Computer Vision';
 for(const [node,en,zh] of texts) node.textContent=cn?zh:en;
 id('lang').querySelector('span').textContent=cn?'EN':'中文';
 id('lang').setAttribute('aria-label',cn?'Switch to English':'切换到中文');
 id('close').setAttribute('aria-label',cn?'关闭':'Close');
 id('arm').setAttribute('aria-label',cn?'双关节机械臂。拖动橙色目标或使用方向键，按 Home 复位。':'Interactive arm. Drag the orange target or use arrow keys. Home resets.');
 id('reset').setAttribute('aria-label',id('reset').title=cn?'机械臂复位':'Reset arm');
 id('filters').setAttribute('aria-label',cn?'筛选项目':'Filter projects');
 id('featured').innerHTML=PROJECTS.slice(0,3).map(p=>`
 <button class="card" data-open="${p.id}"><span class="cover"><img src="art/${p.img}.svg" width="600" height="360" alt=""></span>
 <span class="tag">${p.tags}</span><span class="title">${l(p.title)}${icon}</span><span class="card-result">${p.metric}</span><span class="desc">${l(p.intro)}</span></button>`).join('');
 renderList();
};
const dlg=id('case');
function route(){
 const p=lookup(location.hash.slice(1));
 if(!p){if(dlg.open)dlg.close();return}
 id('case-kind').textContent=p.tags;
 id('detail').innerHTML=`<h2 id="case-title">${l(p.title)}</h2>
 <p class="case-body">${l(p.body[0])}</p>
 <section id="results"></section>
 ${p.body.slice(1).map(s=>`<p class="case-body">${l(s)}</p>`).join('')}
 <p class="case-note"><strong>${cn?'公开版本':'Public version'}</strong> · ${l(p.note)}</p>
 <div id="example"></div>
 <a class="cta" href="${href(p)}" target="_blank" rel="noopener">${cn?'在 GitHub 打开':'View on GitHub'} ${icon}</a>`;
 showResults(p,cn);
 showExample(p.id,cn);
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
}
function dismiss(){
 if(history.state?.caseLink){history.back()}
 else{history.replaceState(null,'',location.pathname+location.search);dlg.close()}
}
id('close').addEventListener('click',dismiss);
dlg.addEventListener('close',()=>{if(returnTo?.isConnected)returnTo.focus({preventScroll:true});returnTo=null});
dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dlg.addEventListener('click',e=>{if(e.target===dlg)dismiss()});
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-open],[data-filter]');
 if(!button)return;
 if(button.dataset.open){
  returnTo=button;
  history.pushState({caseLink:true},'','#'+button.dataset.open);
  route();
 } else {
  active=button.dataset.filter;
  renderList();
  id('filters').querySelector('[aria-pressed="true"]').focus({preventScroll:true});
 }
});
id('lang').addEventListener('click',()=>{
 cn=!cn;const u=new URL(location.href);
 if(cn)u.searchParams.set('lang','zh');else u.searchParams.delete('lang');
 history.replaceState(history.state,'',u);render();
});
window.addEventListener('hashchange',route);
window.addEventListener('popstate',()=>{
 const next=new URLSearchParams(location.search).get('lang')==='zh';
 if(next!==cn){cn=next;render()}
 route()
});
render();route();
})();
