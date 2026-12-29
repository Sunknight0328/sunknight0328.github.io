// Each panel links to the observations behind it. No backend required.
function showResults(p, cn) {
 const host=document.getElementById('results');
 const t=(en,zh)=>cn?zh:en;
 const specs={
  arm:['Target reaches in MuJoCo','MuJoCo 到达目标的场景数',['All','Open','Midpoint','Arc','Wide'],['全部','无障碍','中点','弧线','大禁区'],'reaches.csv'],
  food:['Category suggestions','分类建议',['Apple juice','Egg','Rice vinegar','Shampoo','Mixed'],['苹果汁','鸡蛋（egg）','米醋','洗发水','混合条目'],'tests/category-check.mjs'],
  heat:['Alarms outside fault windows','故障时段外的新增告警',['Bias from start','Bias on day 8','No bias'],['初始偏移','第 8 天偏移','无偏移'],'stress.csv'],
  edit:['Random selections with at most…','随机分配时，语义偏差次数不超过…',['0','1','2','3','4','5','6'],['0','1','2','3','4','5','6'],'allocation.json'],
  shift:['Predictions changed by a colour swap','更换背景颜色后改变预测的物体占比',['Familiar','New colours','New + checker'],['熟悉配色','新配色','新配色加棋盘格'],'ablation.json'],
  arena:['Win rate by opponent','按对手统计的胜率',['Fixed styles','Balanced','Aggressive','Defensive','Switching'],['固定策略','均衡','进攻','防守','切换策略'],'pairs.csv']
 };
 const info=specs[p.id];
 if(!info){host.hidden=true;return}
 const labels=info[cn?3:2], branch=p.id==='food'?'master':'main';
 host.innerHTML='<h3>'+info[cn?1:0]+'</h3><div class="switches">'+labels.map((s,i)=>'<button type="button" data-step="'+i+'">'+s+'</button>').join('')+'</div><div class="stats" aria-live="polite"></div><a class="raw" href="https://github.com/Sunknight0328/'+p.repo+'/blob/'+branch+'/'+info[4]+'" target="_blank" rel="noopener">'+t('Inspect the evidence','查看实验依据')+' ↗</a>';
 const panel=host.querySelector('.stats'), buttons=host.querySelectorAll('[data-step]');
 function compare(names,values,scale,tail,caption){
   return names.map((name,i)=>'<div class="measure"><span>'+name+'</span><b>'+values[i].toLocaleString('en-US')+tail+'</b><div><i style="width:'+Math.min(100,values[i]*100/scale)+'%"></i></div></div>').join('')+'<p>'+caption+'</p>';
 }
 function draw(i){
  buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  const d=EVIDENCE[p.id]?.[i];
  if(p.id==='arm'){
   panel.innerHTML=compare([t('Fixed speeds','固定速度档位'),t('Finer near goal','近目标细调')],d.slice(0,2),d[2],' / '+d[2],i===4?t('All three timeouts were on 600 mm targets. The arm never entered the 100 mm refinement zone.','三次超时都在半径 600 毫米的目标上，机械臂始终没进入 100 毫米细调范围。'):t('The tip must finish within 25 mm in at most 60 rounds. Each pair starts from the same pose.','每组从相同姿态出发，须在 60 轮内将末端误差降到 25 毫米以内。'));
  }else if(p.id==='heat'){
   const note=[t('The offset was already present during calibration.','偏移在校准期间就已存在。'),t('A one-time adjustment missed the later shift and added 53 alarms.','只在第一天校准无法应对后来的偏移，反而多出 53 次告警。'),t('Without an offset, correction added two alarms.','没有偏移时，校准多出两次告警。')];
   panel.innerHTML=compare([t('Uncorrected','未修正'),t('Day-one correction','首日校准')],d.map(x=>x[0]),1100,'',t('Hits out of 600','600 起故障中的命中数')+' · '+d[0][1]+' → '+d[1][1]+t('. ','。')+note[i]);
  }else if(p.id==='shift'){
   panel.innerHTML=compare([t('Shuffled','随机分配'),t('Paired','逐物体配对')],d.map(x=>x[0]),30,'%',t('Scale 0–30%. Correct on all three backgrounds','图示范围 0–30%。三种背景全部正确的占比')+' · '+d[0][1]+'% → '+d[1][1]+t('%. ','%。')+t('Both methods see 1,080 images per run.','两种方法每次训练都用 1,080 张图。'));
  }else if(p.id==='arena'){
   panel.innerHTML=compare([t('Behaviour cloning','行为克隆'),t('After search','输出层搜索后')],d,100,'%',i===4?t('The stress opponent alternates between familiar scripted tactics.','压力测试对手在已有的几种脚本战术之间切换。'):t('Five training runs use the same test schedule and both starting sides.','五次训练统一使用相同的测试赛程，双方交换出场位置。'));
  }else if(p.id==='edit'){
   const hist=EVIDENCE.edit, sum=xs=>xs.reduce((a,b)=>a+b,0);
   const pct=(100*sum(hist.slice(0,i+1))/sum(hist)).toFixed(2);
   panel.innerHTML='<div class="hist" aria-hidden="true">'+hist.map((v,k)=>'<i class="'+(k<=i?'counted':'')+'" style="height:'+100*v/Math.max(...hist)+'%"></i>').join('')+'</div><div class="axis"><span>0</span><span>8</span><span>16</span></div><p><b>'+pct+'%</b> '+t('of matched allocations have '+i+' or fewer violations. The risk rule had one.','的匹配方案最多出现 '+i+' 次语义偏差。风险策略出现了 1 次。')+'</p>';
  }else{
   const samples=[
    [t('apple juice','苹果汁'),t('Fruits','水果'),t('Beverages','饮料')],
    ['egg',t('Vegetables','蔬菜'),t('Eggs','蛋类')],
    ['米醋',t('Grains','谷物'),t('Condiments','调味品')],
    ['shampoo',t('Meat','肉类'),t('Other','其他')],
    ['rice and beef',t('Meat','肉类'),t('Other','其他')]];
   const [line,before,after]=samples[i];
   panel.innerHTML='<div class="line-example"><small>'+t('Receipt line','小票条目')+'</small><strong>'+line+'</strong></div><div class="decision"><span>'+t('Previous','原规则')+' · '+before+'</span> → <b>'+t('Revised','新规则')+' · '+after+'</b></div><p>'+t('Examples from the local text rules. Ambiguous items go to “Other” for manual review.','这些示例来自本地文字分类规则。含糊的条目归入“其他”，留给用户确认。')+'</p>';
  }
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>draw(i)));
 draw(p.id==='edit'?1:0);
}
