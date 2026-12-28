// Small, self-contained examples for the project detail views.
function showExample(id, cn) {
 const target = document.querySelector('#example');
 const t=(en,zh)=>cn?zh:en;
 const charts={
    edit:['results.svg','Interval estimates of semantic violations and background error','语义偏差与背景误差的区间估计'],
    shift:['report.png','Matched and rotated background test results','匹配和轮换背景的测试结果'],
    car:['alignment.svg','Synthetic image showing ball-to-goal alignment','合成球和球门的对齐示例'],
    pcb:['labels.svg','Matching component annotation boxes','元器件标注框匹配'],
    crop:['canopy.svg','Synthetic canopy segmentation and pixel errors','合成冠层与像素分割误差']
 };
 if(charts[id]){
   const [src,en,zh]=charts[id];
   const alt=t(en,zh);
   target.innerHTML=`<a class="result-image" href="art/${src}" target="_blank" rel="noopener"><img src="art/${src}" alt="${alt}"><span>${t('Open full figure ↗','查看大图 ↗')}</span></a>`;
   return;
 }
 if(!['arm','heat','food'].includes(id))return;
 const labels={
   arm:t('Synthetic trial · 25 possible commands','合成试验 · 25 个候选指令'),
   heat:t('Synthetic faults · calibration percentile','合成故障 · 选择校准百分位'),
   food:t('Sample receipt · adjust quantities','示例小票 · 调整数量')
 };
 target.innerHTML=`<div class="demo"><h3>${labels[id]}</h3><div class="switches"></div><div class="output" aria-live="polite"></div></div>`;
 const controls=target.querySelector('.switches'),out=target.querySelector('.output');
 if(id==='arm'){
   const replay=document.createElement('details');
   replay.className='replay';
   replay.innerHTML=`<summary>${t('Watch the MuJoCo replay · ⅛ speed','查看 MuJoCo 仿真回放 · 1/8 倍速')}</summary><div></div>`;
   replay.addEventListener('toggle',()=>{
     replay.querySelector('div').innerHTML=replay.open?`<img src="art/replay.gif" width="856" height="448" alt="${t('Simulated tip error falls from 557.3 to 23.9 millimetres in eight decisions.','经过八次决策，机械臂末端误差由 557.3 降至 23.9 毫米。')}">`:'';
   });
   target.prepend(replay);
 }
 if(id==='food'){
  const items=[[t('Milk','牛奶'),140],[t('Apples','苹果'),90],[t('Carrots','胡萝卜'),130]];
  const counts=[1,1,1],money=n=>'£'+(n/100).toFixed(2);
  controls.className='receipt';
  controls.innerHTML=items.map(([name,price],i)=>`<div class="item"><span>${name}</span>
   <button aria-label="${t('Remove one ','减少一件')+name}" data-i="${i}" data-n="-1">−</button>
   <b>1</b><button aria-label="${t('Add one ','增加一件')+name}" data-i="${i}" data-n="1">+</button>
   <span class="sum"></span></div>`).join('');
  function checkout(){
   let total=0;
   [...controls.children].forEach((line,i)=>{
    const cost=counts[i]*items[i][1];total+=cost;
    line.querySelector('b').textContent=counts[i];
    line.querySelector('.sum').textContent=money(cost);
    line.querySelector('[data-n="-1"]').disabled=counts[i]===0;
    line.querySelector('[data-n="1"]').disabled=counts[i]===9;
   });
   const diff=Math.abs(total-360);
   out.innerHTML=`<div class="sumline"><strong>${t('Item total','清单合计')}</strong><strong>${money(total)}</strong></div>
    <p>${diff?t('The £3.60 receipt differs by ','与小票总计 £3.60 相差 ')+money(diff):t('Matches the £3.60 receipt.','与小票总计 £3.60 一致。')}</p>
    <small>${t('A local illustration of the review step. No image or backend is used.','仅在浏览器模拟核对流程，不使用摄像头或后端。')}</small>`;
  }
  controls.addEventListener('click',e=>{
    const btn=e.target.closest('[data-i]');if(!btn)return;
    counts[+btn.dataset.i]+=+btn.dataset.n;checkout();
  });checkout();return;
 }
 const choices= id==='arm'?[['obstructed',t('Obstacle','有障碍')],['close',t('Near','近目标')],['far',t('Far','远目标')],['near-boundary',t('Boundary','近边界')]]:[['99','99%'],['97','97%'],['95','95%']];
 controls.innerHTML=choices.map(([key,label])=>`<button data-val="${key}">${label}</button>`).join('');
 function score(key){
   [...controls.children].forEach(btn=>btn.setAttribute('aria-pressed',key===btn.dataset.val));
   if(id==='arm'){
    const d=SAMPLES.arm[key];
    const title=t('Exhaustive','完整评分'),partial=t('Conditional','按需评分');
    const grids=[[title,d.legal],[partial,d.scored]].map(([caption,all])=>
      `<div><span>${caption} · ${all.length}</span><div class="grid5" aria-hidden="true">${Array.from({length:25},(_,i)=>
      `<i class="${i===d.winner?'win':all.includes(i)?'calc':d.legal.includes(i)?'skipscore':'blocked'}">${i===d.winner?'✓':''}</i>`).join('')}</div></div>`).join('');
    out.innerHTML=`<div class="matrices">${grids}</div>
     <div class="key">${['win','calc','skipscore','blocked'].map((c,i)=>`<span><i class="${c}"></i>${t(['Winner','Scored','Skipped','Excluded'][i],['选中','已评分','跳过','禁区'][i])}</span>`).join('')}</div>
     <p>${t('Same winning command','两种方法选出相同指令')} <strong>[${d.command.join(', ')}] rad/s</strong>.</p>
     <small>${t('Each cell is one pair of joint velocities. Both modes check all paths for exclusion first.','每个方格代表一组关节角速度。两种方法都先对全部候选轨迹执行禁区检查。')}</small>`;
   }else{
    const d=SAMPLES.heat[key];
    out.innerHTML=`<div class="alarmtable">${['room','coil'].map((sensor,i)=>`<div class="sensor"><span>${i?t('Coil','盘管'):t('Room','室温')}</span>
     <div class="marks" aria-hidden="true">${d[sensor].events.map(hit=>`<i class="${hit?'hit':'miss'}">${hit?'✓':'–'}</i>`).join('')}</div>
     <b>${d[sensor].events.filter(Boolean).length} / 6</b></div>`).join('')}</div>
     <p>${t('New alarms during 325.25 reference hours','325.25 小时参考时段内的新增告警')}</p>
     <p><strong>${t('Room','室温')} ${d.room.starts} · ${t('Coil','盘管')} ${d.coil.starts}</strong></p>
     <small>${t('A tick marks a detected event. Lowering the threshold adds reference alarms here without detecting another event.','对勾表示命中故障。降低阈值会增加这组合成数据的参考时段告警，但并未多检出故障。')}</small>`;
   }
 }
 controls.addEventListener('click',e=>{if(e.target.dataset.val)score(e.target.dataset.val)});
 score(choices[0][0]);
}
