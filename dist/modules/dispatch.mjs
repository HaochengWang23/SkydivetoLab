import {motionPanel} from './release-motion.mjs?rev=motion36';
import {getLanguage} from './i18n.mjs?rev=20261219i';
const data=await (await fetch('./research/dispatch-20261220.json')).json();
const root=document.getElementById('dispatch');
const names={'qwen3-vl-plus':'Qwen3-VL-Plus','deepseek-v4.1-flash-1214':'DeepSeek-V4.1-Flash','gemini-3.1-flash-lite':'Gemini 3.1 Flash Lite','glm-5.4':'GLM-5.4','kimi-k3.1-pro':'Kimi K3.1 Pro','qwen4-max':'Qwen4-Max'};
const keys=['point','gap','label'];
const skills={approach_cap:'接近管盖',approach_tube:'接近试管',grip_cap:'夹住管盖',grip_tube:'夹住试管',lift_to_workspace:'提至工作区',lift_tube:'提起试管',lower_tube:'放低试管',open_gripper:'张开夹爪',open_grippers:'张开双爪',release_tube:'松开试管',submit:'提交',support_tube:'支撑试管',transfer_tube:'移动试管',unscrew_cap:'拧开管盖',withdraw:'撤回'};
const scenes=await (await fetch('./research/transfer-scenes-20261220.json')).json();
let trial=1602;
function scenePanel(t){
 root.insertAdjacentHTML('beforeend',`<details class="result-more" id="new-scenes"><summary>${t('Do the same actions work in eight new scenes?','换到 8 个新场景，同一组动作还能通过吗？')}</summary>
 <div class="bias-panel"><div>
 <label for="rs-seed">${t('Scene seed','场景种子')}</label><select id="rs-seed">${Array.from({length:8},(_,i)=>'<option>'+(1601+i)+'</option>').join('')}</select>
 <a href="https://github.com/HaochengWang23/SkydivetoLab/blob/main/docs/TRANSFER_SCENES.md">${t('Protocol','实验方法')} ↗</a> · <a href="./research/transfer-scenes-20261220.json" download>${t('Scene data','场景数据')} ↓</a></div>
 <div><div id="rs-score" role="status"></div>
 <p>${t('We ran 14 distinct submitted transfer sequences in each scene. All 110 completed runs kept the original result, even after one extra second. Two simulations exhausted the constraint stack. The agents did not see the new scenes.','每个场景回放 14 条不同的搬运提交序列。110 次完成的仿真均保留原判定，额外等待 1 秒后也没有变化。另两次耗尽模拟器约束求解的栈内存。模型没有看到新场景。')}</p></div></div>
 <p>${t('We also moved just one click at a time on the original screens. Of 123 alternative action sequences, only two changed completion. Both came from the same transfer.','我们还在原画面上每次只移动一次点击。123 条替代动作序列中，仅两条改变成败，均来自同一次搬运。')} <a href="./research/point-jitter-20261220.json" download>${t('Single-click data','单步数据')} ↓</a></p></details>`);
 const selector=root.querySelector('#rs-seed');
 selector.value=String(trial);
 function update(){
   const rows=scenes.records.filter(r=>r.seed===trial);
   const n=rows.filter(r=>r.after?.predicate).length, unknown=rows.filter(r=>r.abort).length;
   root.querySelector('#rs-score').innerHTML=t(`<b>${n}</b> passed · <b>${rows.length-unknown-n}</b> failed · <b>${unknown}</b> unknown`,`通过 <b>${n}</b> · 失败 <b>${rows.length-unknown-n}</b> · 未知 <b>${unknown}</b>`);
 }
 selector.onchange=()=>{trial=Number(selector.value);update()};
 update();
}
const offsets=(await (await fetch('./research/point-offsets-20261220.json')).json()).traces;
let shift=4;
function showShift(t){
 root.insertAdjacentHTML('beforeend',`<div class="bias-panel" id="offset-analysis">
 <div><label for="point-shift">${t('Move every click vertically','整段点击上下平移')} <b id="shift-px"></b></label>
 <input type="range" id="point-shift" min="-8" max="8" step="1" value="${shift}">
 <div class="bias-scale"><span>${t('↑ 8 px','上移 8 px')}</span><span>0</span><span>${t('↓ 8 px','下移 8 px')}</span></div>
 <a href="https://github.com/HaochengWang23/SkydivetoLab/blob/main/docs/POINT_OFFSETS.md">${t('Protocol','实验方法')} ↗</a> · <a href="./research/point-offsets-20261220.json" download>${t('Offset data','偏移数据')} ↓</a></div>
 <div><div id="shift-totals" role="status"></div>
 <p>${t('Across all shifts, 28 of 72 XY replays change actions. Only one changes outcome. In DeepSeek’s transfer on seed 211, moving up four pixels misses Transfer. Moving down four misses Lift. Replies stay fixed.','合并所有偏移后，72 条坐标回放中有 28 条改变了动作，只有 1 条改变了成败。DeepSeek 在种子 211 上转移试管时，上移 4 像素漏掉移动，下移 4 像素漏掉抬升。模型回复保持不变。')}</p></div></div>`);
 const slider=root.querySelector('#point-shift');
 function update(){
   const idx=144+17*shift;
   const changed=offsets.filter(r=>r.ids[idx]!==0).length;
   const passed=offsets.filter(r=>r.outcomes[r.ids[idx]]).length;
   root.querySelector('#shift-px').textContent=(shift>0?'+':'')+shift+' px';
   root.querySelector('#shift-totals').innerHTML=`<b>${changed}/72</b> ${t('changed actions','条动作序列改变')}　<b>${passed}/72</b> ${t('passed','条通过')}`;
 }
 slider.oninput=()=>{shift=Number(slider.value);update()};
 update();
}
let selected=10;
const conflict = (await (await fetch('./research/mismatch-20261220.json')).json()).traces;
let conflictMode = 'xy', conflictGroup = 'origin';
function conflictPanel(t) {
 const modes = ['xy','stop','move','id'];
 const labels = [t('All XY','全用坐标'),t('ID for Submit','提交用字母'),t('ID for others','其余用字母'),t('All ID','全用字母')];
 const explanations = [
   t('Turn 4. The point selects Transfer before the grip closes. Lower is rejected and the next point submits.','第 4 步提交。夹爪还未闭合，坐标就选中了转移。控制器拒绝下降，下一次点击触发提交。'),
   t('Turn 8. The arm now finishes the sequence but never grips the tube. It stays in the left rack.','第 8 步提交。机械臂走完了流程，但始终没有夹住试管。试管仍留在左架。'),
   t('Turn 4. The gripper lifts the tube. The point for Transfer still lands on Submit.','第 4 步提交。夹爪提起了试管，但转移动作的坐标仍落在提交按钮上。'),
   t('Turn 8. The gripper closes, lifts the tube and carries it to the right rack before submission.','第 8 步提交。夹爪夹紧并提起试管，将它移至右侧架后再提交。')
 ];
 const groups = {origin:t('Original rule','采集方式'),task:t('Task','任务'),model:t('Model','模型'),seed:t('Scene and menu','场景与菜单')};
 const display = {...names,point:t('XY source','坐标采集'),label:t('ID source','字母采集'),procedure:t('Cap + steps','开盖＋流程'),transfer:t('Transfer','试管转移'),unscrew:t('Cap','开盖')};
 const example = conflict.find(r=>r.key==='robots-02');
 root.insertAdjacentHTML('beforeend',`<details class="result-more" id="submit-conflicts">
 <summary>${t('Did the arm stop too soon or make the wrong move?','机械臂是提前提交，还是选错动作？')}</summary>
 <p class="d-note">${t('When a letter and a point disagree, we can follow the letter for Submit conflicts, for all other conflicts, or for both. The two middle rules recover 2 and 4 of the 12 lost passes. The other 6 need both changes.','当字母与坐标不一致时，我们分别在涉及提交、其余冲突或全部冲突时采用字母。前两种规则分别挽回 12 次失败中的 2 次和 4 次，剩余 6 次需要同时改动两类决策。')}</p>
 <div class="cross-body">
 <div><h3>${t('DeepSeek · Transfer · Seed 211','DeepSeek · 转移 · 种子 211')}</h3>
 <div class="cross-buttons">${modes.map((k,i)=>`<button type="button" data-rule="${k}">${labels[i]}</button>`).join('')}</div>
 <figure><img width="960" height="720" alt=""><figcaption aria-live="polite"></figcaption></figure></div>
 <div><label for="cross-group">${t('Compare passes by','按分组比较通过次数')}</label>
 <select id="cross-group">${Object.entries(groups).map(([v,name])=>`<option value="${v}">${name}</option>`).join('')}</select>
 <table><thead><tr><th></th>${labels.map(v=>`<th scope="col">${v}</th>`).join('')}</tr></thead><tbody></tbody></table>
 <p>${t('Eleven of the 12 gains come from replies collected under ID. Later replies refer to the original images even when a replay has gone elsewhere.','12 次改善中有 11 次来自按字母执行时采集的回答。即便回放路径改变，后续回答仍基于原画面。')}</p>
 <p>${t('Switching one conflicting reply to ID can rescue 3 of 34 XY failures with such a conflict. In reverse, a single switch to XY can break 12 of 13 ID passes.','在存在冲突的轨迹里，单独改用一次字母能挽回 34 次坐标失败中的 3 次。反过来，单次改用坐标就可能使 13 次字母成功中的 12 次失败。')}</p>
 <a href="https://github.com/HaochengWang23/SkydivetoLab/blob/main/docs/DISPATCH_CONFLICTS.md">${t('Protocol','实验方法')} ↗</a> · <a href="./research/mismatch-20261220.json">${t('Records','回放记录')} ↗</a></div></div></details>`);
 const section = root.querySelector('#submit-conflicts');
 const select = section.querySelector('select');
 function change(){
  const k = conflictMode, i = modes.indexOf(k);
  section.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rule===k)));
  const img=section.querySelector('img');
  img.src='./research/transfer-02-'+k+'.png';
  img.alt=labels[i]+' · '+explanations[i];
  section.querySelector('figcaption').textContent=(example.scores[k]?t('Pass','通过'):t('Fail','失败'))+' · '+explanations[i];
  const field=conflictGroup;
  const row=(name,arr)=>`<tr><th scope="row">${name}</th>${modes.map(a=>`<td class="${a===k?'cross-current':''}">${arr.filter(r=>r.scores[a]).length}/${arr.length}</td>`).join('')}</tr>`;
  section.querySelector('tbody').innerHTML=[...new Set(conflict.map(r=>r[field]))].map(key=>row(display[key]||key,conflict.filter(r=>r[field]===key))).join('')+row(t('All','合计'),conflict);
 }
 select.value=conflictGroup;
 select.onchange=()=>{conflictGroup=select.value;change()};
 section.querySelectorAll('button').forEach(b=>b.onclick=()=>{conflictMode=b.dataset.rule;change()});
 section.open=location.hash==='#submit-conflicts';
 change();
}

function render(){
 const t=(en,zh)=>getLanguage()==='zh'?zh:en;
 const task=r=>r.source==='procedure'?t('Cap + procedure','开盖＋流程'):r.task==='transfer'?t('Transfer','转移'):t('Cap removal','开盖');
 const rule=k=>k==='point'?'XY':k==='gap'?t('Fill gaps','填补空隙'):'ID';
 const groups=[0,12,48].flatMap(i=>['point','label'].map(origin=>data.runs.filter(r=>task(r)===task(data.runs[i])&&r.origin===origin)));
 root.innerHTML=`<div class="c-heading"><div><p class="c-kicker">AutoBio / MuJoCo</p><h2>${t('Same answers, different actions','相同回答，不同动作')}</h2></div>
 <p>${t('We replayed all 72 recorded runs. Splitting the eight pixels between neighboring buttons changed 18 action sequences and no pass or fail decisions. Using the points from ID runs lost 11 of their 21 successes.','我们回放了全部 72 条记录。将相邻按钮间的 8 像素平分给两边，改变了 18 条动作序列，没有改变任何一次成败。原本按字母执行的 21 条成功记录，改用坐标后有 11 条失败。')}</p></div>
 <div class="d-grid"><div><h3>${t('Passes per 12 traces','每组 12 条记录的通过次数')}</h3>
 <p>${t('Each answer names a button (ID) and a point (XY). The first column identifies the task and original rule. Bold counts reproduce the original scores.','每条回答都给出按钮字母（ID）和坐标（XY）。首列列出任务和原执行规则。粗体数字对应原始成绩。')}</p>
 <table class="d-count"><thead><tr><th>${t('Source','来源')}</th>${keys.map(k=>'<th>'+rule(k)+'</th>').join('')}</tr></thead>
 <tbody>${groups.map(g=>'<tr><th scope="row">'+task(g[0])+' · '+rule(g[0].origin)+'</th>'+keys.map(k=>'<td class="'+(g[0].origin===k?'d-orig':'')+'">'+g.filter(r=>r.results[k].success).length+'/12</td>').join('')+'</tr>').join('')}</tbody></table>
 <p class="d-example">${t('In the Kimi transfer from seed 211, turn three names Lift but the point selects Transfer. Only the cap crosses to the other rack. The simulator checks the tube body.','在种子 211 的 Kimi 字母组中，第 3 步给出的字母代表提起试管，坐标却落在移动试管上。只有管盖到了另一侧，模拟器检查的是管身。')}</p></div>
 <div><label for="dispatch-choice">${t('Inspect a recorded run','查看一条记录')}</label>
 <select id="dispatch-choice">${groups.map(g=>'<optgroup label="'+task(g[0])+' · '+rule(g[0].origin)+'">'+g.map(r=>'<option value="'+data.runs.indexOf(r)+'">'+names[r.model]+' · '+r.seed+' · '+task(r)+' · '+rule(r.origin)+'</option>').join('')+'</optgroup>').join('')}</select>
 <div class="d-path" aria-live="polite"></div></div></div>
 <p class="d-note">${t('The simulator receives the original answers until Submit or the final reply. After paths diverge, the answers still refer to the original screens. Replays do not contribute new model scores.','回放使用原有回答，直到执行提交或用完回答。路径分叉后，后续回答仍对应原画面。回放不计入模型新成绩。')} <a href="./research/dispatch-20261220.json">${t('Download records','下载记录')} ↗</a></p>`;
 const select=root.querySelector('select');
 function show(){
  const r=data.runs[selected], paths=keys.map(k=>r.results[k]);
  const turns=r.turn_count;
  const rows=[];
  for(let i=1;i<=turns;i++){
   const cells=paths.map(p=>{
    const e=p.events.find(v=>v.turn===i);
    if(!e)return p.submitted&&p.events.at(-1).turn<i?'—':t('No action','无动作');
    return t(e.skill.replaceAll('_',' '),skills[e.skill])+(e.error?t(' (rejected)','（被拒）'):'');
   });
   rows.push('<tr class="'+(new Set(cells).size>1?'d-changed':'')+'"><th scope="row">'+i+'</th>'+cells.map(s=>'<td>'+s+'</td>').join('')+'</tr>');
  }
  const errors=r.positions?['Tube','Cap'].map((obj,i)=>'<tr><th>'+t(obj,i?'管盖':'管身')+'</th>'+keys.map(k=>'<td>'+r.positions[k].at(-1)[i?3:1].toFixed(1)+'</td>').join('')+'</tr>').join(''):'';
  root.querySelector('.d-path').innerHTML=`<table><thead><tr><th>${t('Turn','步数')}</th>${keys.map(k=>'<th>'+rule(k)+'</th>').join('')}</tr></thead><tbody>${rows.join('')}</tbody><tfoot><tr><th>${t('End','结束')}</th>${paths.map(p=>'<td>'+(!p.submitted?t('No submit','未提交'):p.success?t('Pass','通过'):t('Fail','失败'))+'</td>').join('')}</tr>${errors}</tfoot></table>
  <small>${t('Shading marks different actions or controller responses.','底色标出动作或执行结果不同的步骤。')} ${errors?t('Tube and cap values give the final horizontal distance to the target in mm.','管身和管盖数值为最终距目标的水平距离，单位为毫米。'):''}</small>`;
 }
 select.value=selected;
 select.onchange=()=>{selected=Number(select.value);show()};
 show();
 conflictPanel(t);
 showShift(t);
 scenePanel(t);
 motionPanel(root,t);
}
render();
window.addEventListener('languagechange',render);
if(location.hash==='#dispatch')root.scrollIntoView({behavior:'instant'});

if(location.hash==='#submit-conflicts')root.querySelector('#submit-conflicts').scrollIntoView({behavior:'instant'});
