import {getLanguage} from './i18n.mjs?rev=20261219i';
const t=(en,zh)=>getLanguage()==='zh'?zh:en;
const $=s=>document.querySelector(s);
const sem=$('#voltage');
const rack=$('#rack-rows');
const voltageURL='./research/sem-voltage-20261220.json';
const rowsURL='./research/rack-rows-20261220.json';
let block=1,group=1,delay=150;
const levels=[10,15,20,30];
const groups=[[1801,0],[1801,4],[1901,4]];
const cases=await (await fetch(voltageURL)).json();
const links=(name,url)=>`<p class="pair-links"><a href="https://github.com/HaochengWang23/SkydivetoLab/blob/main/docs/${name}.md">${t('Method and checks','实验方法与核验')} ↗</a><a href="${url}" download>${t('Data','数据')} ↓</a></p>`;
const option=(value,label,current)=>`<option value="${value}" ${value===current?'selected':''}>${label}</option>`;
function scans(){
 const rows=cases.runs.filter(r=>r.block===block).sort((a,b)=>a.kv-b.kv);
 const title=t('Average gray level','平均灰度');
 sem.innerHTML=`<div class="c-heading"><div><p class="c-kicker">SEM / ${t('16 scripted scans','16 次脚本扫描')}</p><h2>${t('Four voltages, the same score','四档电压，评分相同')}</h2></div>
 <p>${t('The task requests 10 kV. Every setting earns full credit. Compare the brightness of the saved WOOD images. In each block we changed only the voltage setting and varied the order across blocks.','任务要求 10 kV，四档设置都拿到满分。对比保存的木材样品图像亮度。每组只改变电压设置，四组采用不同的操作顺序。')}</p></div>
 <div class="pair-controls"><label>${t('Block','实验分组')} <select>${levels.map((_,i)=>option(i+1,i+1,block)).join('')}</select></label>
 <span>${t('Scan order','扫描顺序')} · ${[...rows].sort((a,b)=>a.position-b.position).map(r=>r.kv).join(' → ')} kV</span></div>
 <table><thead><tr><th>kV</th><th>${title} · 0–255</th><th>${t('White pixels','纯白像素')}</th><th>${t('Score','评分')}</th></tr></thead>
 <tbody>${rows.map(r=>`<tr><th scope="row">${r.kv}</th><td><div class="grayline"><b style="width:${100*r.mean/255}%"></b><span>${r.mean.toFixed(2)}</span></div></td><td>${(r.white*100/(r.size[0]*r.size[1])).toFixed(2)}%</td><td>${r.passed.length}/11</td></tr>`).join('')}</tbody></table>
 <p class="pair-note">${t('Each mean uses all 743,424 pixels of the saved PNG. White means gray level 255. The labels describe a simulator setting. Brightness varies with the renderer and scan noise.','均值取自每张 PNG 的全部 743,424 个像素。纯白指灰度值为 255。电压是模拟器上的标记，渲染方式和扫描噪声也会影响亮度。')}</p>${links('SEM_VOLTAGE',voltageURL)}`;
 sem.querySelector('select').onchange=e=>{block=Number(e.target.value);scans();sem.querySelector('select').focus({preventScroll:true})};
}
scans();
let subset;
function rows(){
 if(!subset)return;
 const [first,cell]=groups[group];
 const names=[t('Short · original','短程 · 原组'),t('Middle · original','中程 · 原组'),t('Middle · new starts','中程 · 新姿态')];
 const seeds=Array.from({length:8},(_,i)=>first+i);
 const records=subset.filter(r=>seeds.includes(r.seed)&&r.cell===cell&&r.delay===delay);
 const pass=(s,x)=>records.find(r=>r.seed===s&&r.x===x).passed;
 const forward=seeds.filter(s=>pass(s,282)).length,reverse=seeds.filter(s=>pass(s,318)).length;
 const mark=v=>`<span class="${v?'row-ok':'row-fail'}">${v?t('Pass','通过'):t('Fail','失败')}</span>`;
 const y=cell===4?200:164;
 rack.innerHTML=`<div class="c-heading"><div><p class="c-kicker">AutoBio / ${t('Paired replays','配对回放')}</p><h2>${t('Swap the two rack rows','交换两个试管架的行位')}</h2></div>
 <p>${t('Keep the arm start and travel distance fixed. Reverse the 36 mm sideways component by exchanging the source and destination rows. We selected this comparison on eight starts and repeated it on eight new ones.','固定机械臂初始姿态与位移长度，交换起始行和目标行，让 36 毫米的横向位移反向。我们从八个姿态中选出这一对照，再用八个新姿态复测。')}</p></div>
 <div class="pair-controls"><label>${t('Route','路线')} <select id="row-group">${names.map((n,i)=>option(i,n,group)).join('')}</select></label><label>${t('Before lifting','上提前')} <select id="row-mode">${option(150,t('Move 300 ms','横移 300 毫秒'),delay)}${option(0,t('Lift immediately','直接上提'),delay)}</select></label></div>
 <table><caption>y · −${y} → +${y} mm</caption><thead><tr><th>${t('Arm start','初始姿态')}</th><th>x · 282 → 318 mm</th><th>x · 318 → 282 mm</th></tr></thead><tbody>
 ${seeds.map(s=>`<tr><th scope="row">${s}</th>${[282,318].map(x=>`<td>${mark(pass(s,x))}</td>`).join('')}</tr>`).join('')}</tbody>
 <tfoot><tr><th>${t('Passes','通过')}</th><td>${forward}/8</td><td>${reverse}/8</td></tr></tfoot></table>
 <p class="pair-note">${t('Both endpoints change. This comparison cannot separate the direction of travel from the starting and finishing positions. Each outcome is scored at submission.','起点与终点一起改变，因此无法单独判断方向的影响。表中结果按提交时刻评分。')}</p>${links('RACK_ROWS',rowsURL)}`;
 for(const [id,set] of [['row-group',v=>group=v],['row-mode',v=>delay=v]]){
  $('#'+id).onchange=e=>{set(Number(e.target.value));rows();$('#'+id).focus({preventScroll:true})}
 }
}
window.addEventListener('languagechange',()=>{scans();rows()});
if(location.hash==='#voltage')sem.scrollIntoView({behavior:'instant'});
subset=(await (await fetch(rowsURL)).json()).comparison;
rows();
if(location.hash==='#rack-rows')rack.scrollIntoView({behavior:'instant'});
const correctionURL='./research/recenter-20261220.json';
const repairs=(await (await fetch(correctionURL)).json()).routes;
const correction=$('#recenter');
let route=1,field='passed';
function showRecovery(){
 const mark=v=>`<span class="${v?"row-ok":"row-fail"}">${v?t("Pass","通过"):t("Fail","失败")}</span>`;
 const trial=repairs[route];
 const metrics={passed:t('At submission','提交结果'),gap:t('Cap–body gap · mm','管盖与管身间距 · 毫米'),offset:t('Gripper offset · mm','夹爪偏移 · 毫米'),height:t('Final height · mm','提交时高度 · 毫米')};
 const number=x=>x.toFixed(2);
 const cells=trial.runs.map(x=>x.results);
 const durations=cells.map(rs=>rs[1].added_ms);
 const lo=Math.min(...durations),hi=Math.max(...durations);
 const duration=lo===hi?lo:lo+'–'+hi;
 const totals=[0,1,2].map(i=>{
   const values=cells.map(rs=>rs[i][field]).sort((a,b)=>a-b);
   return field==='passed'?values.filter(Boolean).length+'/8':number((values[3]+values[4])/2);
 });
 const coords=r=>r.source.map((v,k)=>r.target[k]===v?v:v+' → '+r.target[k]);
 correction.innerHTML=`<div class="c-heading"><div><p class="c-kicker">AutoBio / ${t('Matched corrections','配对纠偏')}</p><h2>${t('Can the gripper recover?','夹爪能否纠正提前横移？')}</h2></div>
 <p>${t('All three scripts move sideways for 300 ms. They then lift immediately, hold the last command, or return to the horizontal position recorded at grasp. Hold and Return take the same time before lift.','三个脚本都提前横移 300 毫秒。此后分别立即上提、保持上一条控制指令，或回到抓取时的水平位置。后两组在上提前耗时相同。')}</p></div>
 <div class="pair-controls"><label>${t('Route','路线')} <select id="recover-route">${repairs.map((r,i)=>option(i,(i<2?t('Center','中间'):t('Shifted','平移'))+' · Δx '+(r.target[0]-r.source[0])+' · y '+r.source[1],route)).join('')}</select></label>
 <label>${t('Measure','指标')} <select id="recover-field">${Object.entries(metrics).map(([k,v])=>option(k,v,field)).join('')}</select></label></div>
 <table><caption>x ${coords(trial)[0]} mm · y ${coords(trial)[1]} mm · ${t('Hold or return','保持或回位')} ${duration} ms</caption>
 <thead><tr>${[t('Arm start','初始姿态'),t('Lift now','立即上提'),t('Hold','保持'),t('Return','回位')].map(v=>`<th>${v}</th>`).join('')}</tr></thead>
 <tbody>${trial.runs.map(r=>`<tr><th scope="row">${r.seed}</th>${r.results.map(a=>`<td>${field==='passed'?mark(a.passed):number(a[field])}</td>`).join('')}</tr>`).join('')}</tbody>
 <tfoot><tr><th>${field==='passed'?t('Passes','通过'):t('Median','中位数')}</th>${totals.map(n=>`<td>${n}</td>`).join('')}</tr></tfoot></table>
 <p class="pair-note">${t('Gap and horizontal offset are measured just before lift. Offset uses the gripper position at grasp as its reference. The two center routes reuse the previous interruptions. The shifted routes use eight new arm starts. These are scripted simulations.','间距和水平偏移均在上提前测量，偏移以抓取时的夹爪位置为基准。中间两条路线复用上组实验的中断状态，两条平移路线共用八个新初始姿态。所有动作均由脚本控制。')}</p>${links('RECENTER',correctionURL)}`;
 for(const [id,set] of [['recover-route',v=>route=Number(v)],['recover-field',v=>field=v]]){
  $('#'+id).onchange=e=>{set(e.target.value);showRecovery();$('#'+id).focus({preventScroll:true})};
 }
}
window.addEventListener('languagechange',showRecovery);
showRecovery();
if(location.hash==='#recenter')correction.scrollIntoView({behavior:'instant'});
